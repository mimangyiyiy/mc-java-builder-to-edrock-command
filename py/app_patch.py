def web_preview(fn):
    import json, io, sys, traceback
    b = io.StringIO(); o = sys.stdout; sys.stdout = b
    try:
        bl, w, h, l = parse_building('/tmp/' + fn)
        if not bl: return json.dumps({'error': '\u672a\u627e\u5230\u65b9\u5757'})
        pd = _get_block_preview_data(bl, w, h, l)
        bid_map = {}
        for bk in bl:
            if isinstance(bk, (list, tuple)) and len(bk) >= 4:
                bid_map[(int(bk[0]), int(bk[1]), int(bk[2]))] = bk[3]
            elif isinstance(bk, dict):
                bid_map[(int(bk.get('x', 0)), int(bk.get('y', 0)), int(bk.get('z', 0)))] = bk.get('id', '')
        # 合并子 box 为方块级 + 计算六向面可见性 vf [east,west,up,down,south,north]
        seen = {}
        for d in pd:
            gk = (d['gx'], d['gy'], d['gz'])
            if gk not in seen:
                d['bid'] = bid_map.get(gk, '')
                d['vf'] = [1, 1, 1, 1, 1, 1]
                seen[gk] = d
        # 遮挡源: 不透明方块(石头/红石粉/按钮/台阶/楼梯/完整方块等)都遮挡邻居的面,
        # 只有"透明方块"(玻璃/冰/树叶/花/草/火把/灯笼等)不遮挡, 避免误剔除面
        TRANS_EXACT = ('torch','wall_torch','soul_torch','soul_wall_torch','redstone_torch','redstone_wall_torch','lantern','soul_lantern','chain','end_rod','lightning_rod','mushroom','red_mushroom','brown_mushroom','crimson_fungus','warped_fungus','crimson_roots','warped_roots','short_grass','tall_grass','seagrass','tallgrass','dead_bush','fern','vine','lily_pad','scaffolding','air','barrier','structure_void','piston_head','sticky_piston_head','sea_pickle','turtle_egg','sniffer_egg','frogspawn','glow_lichen','sculk_vein','hanging_roots','mangrove_propagule','spore_blossom','candle','cactus','snow_layer','powder_snow','moss_block','nether_sprouts')
        TRANS_KW = ('glass','ice','leaves','water','lava','slime','honey','carpet','banner','flower','kelp','sapling','bamboo','sugar_cane','chorus','spawner','beacon','cocoa','nether_wart','wheat','carrots','potatoes','beetroots','rail','coral_fan','coral_wall_fan','twisting_vines','weeping_vines','cave_vines','dripleaf','pitcher','torchflower','flower_pot','candle','fence','iron_bars','poppy','dandelion','orchid','daisy','tulip','allium','cornflower','rose','sunflower','lilac','peony','wither_rose')
        def _is_transparent(bid):
            n2 = (bid or '').split('[')[0].split(':')[-1].lower()
            if not n2:
                return False
            if n2 in TRANS_EXACT:
                return True
            return any(kw in n2 for kw in TRANS_KW)
        # 遮挡源 = 不透明 且 完整实心(占满 1x1x1):
        #   - 石头/木板/草方块/海晶灯等完整方块遮挡邻居面 (原版行为)
        #   - 按钮/红石粉/台阶/楼梯/栅栏等不完整方块不遮挡, 避免把邻居整面剔除
        #   - 玻璃/火把/花等透明方块不遮挡
        FULL_EXTRA = ('sea_lantern', 'jack_o_lantern')  # _z23 误判为灯笼盒但实际完整
        NONFULL_EXACT = ('redstone_wire', 'tripwire', 'tripwire_hook', 'repeater', 'comparator', 'target')  # _z23 无分支默认全盒, 但实际不完整
        solid = {}
        for gk, d in seen.items():
            bid = d.get('bid') or ''
            n2 = bid.split('[')[0].split(':')[-1].lower()
            if _is_transparent(bid) or n2 in NONFULL_EXACT:
                solid[gk] = False
                continue
            if n2 in FULL_EXTRA:
                solid[gk] = True
                continue
            try:
                boxes = _z23(bid) if bid else [(0,0,0,1,1,1)]
            except Exception:
                boxes = [(0,0,0,1,1,1)]
            solid[gk] = len(boxes) == 1 and boxes[0] == (0, 0, 0, 1, 1, 1)
        DIRS = [(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]
        for gk, d in seen.items():
            # 自身不完整/透明方块: 永不剔面(贴着完整方块的那一面也必须渲染),
            # 只有"完整实心方块"才剔除被实心邻居完全挡住的面(原版 face culling 行为)
            if not solid.get(gk, False):
                continue
            for i, dr in enumerate(DIRS):
                ng = (gk[0]+dr[0], gk[1]+dr[1], gk[2]+dr[2])
                if ng in solid and solid[ng]:
                    d['vf'][i] = 0
        pd = list(seen.values())
        print(f'\u9884\u89c8: {len(pd)} \u65b9\u5757, {w}x{h}x{l}')
        return json.dumps({'log': b.getvalue(), 'blocks': len(pd), 'width': w, 'height': h, 'length': l, 'block_data': pd})
    except Exception as e:
        return json.dumps({'error': str(e), 'trace': traceback.format_exc()})
    finally:
        sys.stdout = o