import json
# ---- 分片接口: 让 JS 能分批处理, 片间让出主线程, 页面不假死 ----
_CV = {'blocks': None, 'w': 0, 'h': 0, 'l': 0, 'layers': None, 'keys': None, 'ci': 0, 'out': []}
_PV = {'blocks': None, 'w': 0, 'h': 0, 'l': 0, 'i': 0, 'out': [], 'seen': None, 'bid_map': None}
_Z23C = {}

def _z23c(bid):
    if bid not in _Z23C:
        try:
            _Z23C[bid] = _z23(bid) if bid else [(0, 0, 0, 1, 1, 1)]
        except Exception:
            _Z23C[bid] = [(0, 0, 0, 1, 1, 1)]
    return _Z23C[bid]

def cv_parse(fn):
    bl, w, h, l = parse_building('/tmp/' + fn)
    _CV['blocks'] = bl; _CV['w'] = w; _CV['h'] = h; _CV['l'] = l
    _CV['out'] = []; _CV['ci'] = 0
    return json.dumps({'blocks': len(bl), 'w': w, 'h': h, 'l': l})

async def cv_prepare():
    lg = {}
    _yc = 0
    for b in _CV['blocks']:
        y = int(b['y']); z = int(b['z']); x = int(b['x'])
        _yc += 1
        if _yc % 40000 == 0:
            await _pv_yield()
        if y not in lg: lg[y] = {}
        if z not in lg[y]: lg[y][z] = {}
        lg[y][z][x] = (_z01(b['id']), b['id'])
    _CV['layers'] = lg; _CV['keys'] = sorted(lg.keys()); _CV['ci'] = 0; _CV['out'] = []
    return json.dumps({'layers': len(_CV['keys'])})

def cv_chunk(n):
    w = _CV['w']; l = _CV['l']; keys = _CV['keys']; lg = _CV['layers']
    start = _CV['ci']; end = min(start + int(n), len(keys))
    out = []
    for idx in range(start, end):
        y = keys[idx]; layer = lg[y]
        grid = []
        for z in range(l):
            row = []
            for x in range(w):
                d0 = layer.get(z)
                row.append(d0.get(x, None) if d0 else None)
            grid.append(row)
        visited = set()
        for z in range(l):
            for x in range(w):
                cell = grid[z][x]
                if cell is None or (x, z) in visited:
                    continue
                (block_id, java_id) = cell
                x_end = x
                while x_end + 1 < w and grid[z][x_end + 1] is not None and (grid[z][x_end + 1][0] == block_id) and ((x_end + 1, z) not in visited):
                    x_end += 1
                z_end = z
                can_expand = True
                while can_expand and z_end + 1 < l:
                    for cx2 in range(x, x_end + 1):
                        cc = grid[z_end + 1][cx2]
                        if cc is None or cc[0] != block_id or (cx2, z_end + 1) in visited:
                            can_expand = False
                            break
                    if can_expand:
                        z_end += 1
                for vz in range(z, z_end + 1):
                    for vx in range(x, x_end + 1):
                        visited.add((vx, vz))
                if x_end > x or z_end > z:
                    out.append({'y': y, 'type': 'fill_2d', 'x1': x, 'z1': z, 'x2': x_end, 'z2': z_end, 'block': block_id, 'java_id': java_id})
                else:
                    out.append({'y': y, 'type': 'setblock', 'x': x, 'z': z, 'block': block_id, 'java_id': java_id})
    _CV['ci'] = end
    for e in out:
        _CV['out'].append(e)
    return json.dumps({'done': end, 'total': len(keys), 'n': len(out)})

async def cv_commands(fn, mode, sb, sp, ht, bt, mc, tl, an):
    b = io.StringIO(); o = sys.stdout; sys.stdout = b
    try:
        use_unless = mode == 'dual'
        cm = await generate_commands_typed(_CV['out'], Path(fn).stem, _CV['w'], _CV['l'], use_unless=use_unless, scoreboard_name=sb, speed=int(sp), h_tag=ht, b_tag=bt, max_chars=int(mc), tilted=(not use_unless and tl == 'true'), armorstand_name=an)
        return json.dumps({'commands': '\n'.join(cm) if cm else '', 'log': b.getvalue(), 'blocks': len(_CV['blocks']), 'compressed': len(_CV['out']), 'total_cmds': len(cm) if cm else 0, 'width': _CV['w'], 'height': _CV['h'], 'length': _CV['l']})
    except Exception as e:
        return json.dumps({'error': str(e), 'trace': traceback.format_exc()})
    finally:
        sys.stdout = o

def pv_parse(fn):
    bl, w, h, l = parse_building('/tmp/' + fn)
    _PV['blocks'] = bl; _PV['w'] = w; _PV['h'] = h; _PV['l'] = l
    _PV['i'] = 0; _PV['out'] = []; _PV['seen'] = {}
    bid_map = {}
    for bk in bl:
        bid_map[(int(bk['x']), int(bk['y']), int(bk['z']))] = bk['id']
    _PV['bid_map'] = bid_map
    return json.dumps({'blocks': len(bl), 'w': w, 'h': h, 'l': l})

def pv_chunk(n):
    bl = _PV['blocks']; w = _PV['w']; l = _PV['l']
    cx = w / 2; cz = l / 2
    i = _PV['i']; end = min(i + int(n), len(bl))
    out = []
    for k in range(i, end):
        b = bl[k]
        bid = b['id']
        if not bid or bid in ('air', 'minecraft:air'):
            continue
        gx = int(b['x']); gy = int(b['y']); gz = int(b['z'])
        gk = (gx, gy, gz)
        if gk in _PV['seen']:
            continue
        _PV['seen'][gk] = 1
        cands = list(_texture_name(bid))
        if not cands:
            tex = bid.split(':')[-1].split('[')[0] + '.png'
            cands = [tex]
        tex = cands[0]
        boxes = _z23c(bid)
        (bx1, by1, bz1, bx2, by2, bz2) = boxes[0]
        out.append({'x': gx - cx, 'y': gy, 'z': gz - cz, 'ox': bx1, 'oy': by1, 'oz': bz1,
                    'sx': bx2 - bx1, 'sy': by2 - by1, 'sz': bz2 - bz1, 't': tex, 'tc': cands,
                    'gx': gx, 'gy': gy, 'gz': gz})
    _PV['i'] = end
    for e in out:
        _PV['out'].append(e)
    return json.dumps({'done': end, 'total': len(bl), 'n': len(out), 'items': out})

def pv_finish():
    pd = _PV['out']; bid_map = _PV['bid_map']
    for d in pd:
        d['bid'] = bid_map.get((d['gx'], d['gy'], d['gz']), '')
        d['vf'] = [1, 1, 1, 1, 1, 1]
    TRANS_EXACT = ('torch','wall_torch','soul_torch','soul_wall_torch','redstone_torch','redstone_wall_torch','lantern','soul_lantern','chain','end_rod','lightning_rod','mushroom','red_mushroom','brown_mushroom','crimson_fungus','warped_fungus','crimson_roots','warped_roots','short_grass','tall_grass','seagrass','tallgrass','dead_bush','fern','vine','lily_pad','scaffolding','air','barrier','structure_void','piston_head','sticky_piston_head','sea_pickle','turtle_egg','sniffer_egg','frogspawn','glow_lichen','sculk_vein','hanging_roots','mangrove_propagule','spore_blossom','candle','cactus','snow_layer','powder_snow','moss_block','nether_sprouts')
    TRANS_KW = ('glass','ice','leaves','water','lava','slime','honey','carpet','banner','flower','kelp','sapling','bamboo','sugar_cane','chorus','spawner','beacon','cocoa','nether_wart','wheat','carrots','potatoes','beetroots','rail','coral_fan','coral_wall_fan','twisting_vines','weeping_vines','cave_vines','dripleaf','pitcher','torchflower','flower_pot','candle','fence','iron_bars','poppy','dandelion','orchid','daisy','tulip','allium','cornflower','rose','sunflower','lilac','peony','wither_rose')
    def _is_transparent(bid):
        n2 = (bid or '').split('[')[0].split(':')[-1].lower()
        if not n2:
            return False
        if n2 in TRANS_EXACT:
            return True
        return any(kw in n2 for kw in TRANS_KW)
    FULL_EXTRA = ('sea_lantern', 'jack_o_lantern')
    NONFULL_EXACT = ('redstone_wire', 'tripwire', 'tripwire_hook', 'repeater', 'comparator', 'target')
    solid = {}
    for d in pd:
        gk = (d['gx'], d['gy'], d['gz'])
        bid = d.get('bid') or ''
        n2 = bid.split('[')[0].split(':')[-1].lower()
        if _is_transparent(bid) or n2 in NONFULL_EXACT:
            solid[gk] = False
            continue
        if n2 in FULL_EXTRA:
            solid[gk] = True
            continue
        bx = _z23c(bid)
        solid[gk] = len(bx) == 1 and bx[0] == (0, 0, 0, 1, 1, 1)
    DIRS = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]
    for d in pd:
        gk = (d['gx'], d['gy'], d['gz'])
        # 自身不完整/透明: 永不剔面(贴着完整方块的那一面也必须渲染)
        if not solid.get(gk, False):
            continue
        for i, dr in enumerate(DIRS):
            ng = (gk[0] + dr[0], gk[1] + dr[1], gk[2] + dr[2])
            if ng in solid and solid[ng]:
                d['vf'][i] = 0
    vfs = [d['vf'] for d in pd]
    return json.dumps({'vfs': vfs, 'bids': [d['bid'] for d in pd], 'blocks': len(pd), 'width': _PV['w'], 'height': _PV['h'], 'length': _PV['l'],
                       'log': '预览: %d 方块, %dx%dx%d' % (len(pd), _PV['w'], _PV['h'], _PV['l'])})


# ============================================================================
# TileEntities / BlockEntities / Entities 二次扫描(只读)
# 独立于 parse_building 的方块解析, 从结构 NBT 中读出附带的方块实体与实体,
# 提取类型/文字/内容摘要, 返回与方块同坐标系的 {x,y,z,t,s,k} 标签列表。
# 不改动任何现有解析/转换逻辑; 解析失败时安全返回空列表。
# ============================================================================
_cv = __import__('converter')

def _ntxt(v):
    """把 MC 文本(可能带 JSON text 组件/引号)清洗成纯文本"""
    if v is None:
        return ''
    if not isinstance(v, str):
        v = str(v)
    v = v.strip()
    if not v:
        return ''
    if v[:1] in ('{', '[', '"'):
        o = None
        s = v
        for _ in range(3):
            try:
                o = json.loads(s)
                break
            except Exception:
                if len(s) >= 2 and s[:1] == '"' and s[-1:] == '"':
                    s = s[1:-1]   # 剥掉旧版额外包一层的外引号再试
                    continue
                break
        if isinstance(o, str):
            return o
        if isinstance(o, list):
            buf = []
            for it in o:
                if isinstance(it, str):
                    buf.append(it)
                elif isinstance(it, dict):
                    t = it.get('text')
                    if not t:
                        t = it.get('translate') or it.get('fallback') or ''
                    if t:
                        buf.append(str(t))
            return ''.join(buf)
        if isinstance(o, dict):
            t = o.get('text')
            if not t:
                t = o.get('translate') or o.get('fallback') or ''
            return str(t) if t else ''
    return v.replace('\\"', '"').replace('\\n', ' ')

def _pos3(o):
    """从 dict/list/Pos 拿 (x,y,z) int; 拿不到返回 None"""
    for pk in ('pos', 'Pos', 'Position'):
        pv = o.get(pk)
        if isinstance(pv, (list, tuple)) and len(pv) >= 3:
            return (int(round(pv[0])), int(round(pv[1])), int(round(pv[2])))
    x = o.get('x'); y = o.get('y'); z = o.get('z')
    if x is not None and y is not None and z is not None:
        return (int(x), int(y), int(z))
    return None

def _jbase(o):
    s = str(o.get('id', '') or '').lower()
    return s.split(':')[-1].replace('minecraft_', '')

def _pretty(base):
    mp = {'armor_stand': '盔甲架', 'minecart': '矿车', 'item_frame': '物品展示框',
          'painting': '画', 'boat': '船', 'villager': '村民', 'item': '掉落物',
          'tnt': 'TNT', 'player': '玩家', 'slime': '史莱姆', 'allay': '悦灵'}
    for k, v in mp.items():
        if k in base:
            return v
    return base.replace('_', ' ').strip().title()

def _sign_lines(te):
    lines = []
    ft = te.get('front_text')
    if isinstance(ft, dict):
        ms = ft.get('messages')
        if isinstance(ms, list):
            for m in ms:
                t = _ntxt(m)
                if t:
                    lines.append(t)
    if not lines:
        for k in ('Text1', 'Text2', 'Text3', 'Text4'):
            v = te.get(k)
            if isinstance(v, str):
                t = _ntxt(v)
                if t:
                    lines.append(t)
    return lines

# ---- 物品中文短名与容器内容摘要 ----
_ITEM_CN = {
    'air': '空气', 'stone': '石头', 'cobblestone': '圆石', 'dirt': '泥土', 'grass_block': '草方块',
    'sand': '沙子', 'gravel': '沙砾', 'oak_log': '橡木原木', 'oak_planks': '橡木木板',
    'glass': '玻璃', 'iron_block': '铁块', 'gold_block': '金块', 'diamond_block': '钻石块',
    'coal': '煤炭', 'charcoal': '木炭', 'iron_ingot': '铁锭', 'gold_ingot': '金锭', 'copper_ingot': '铜锭',
    'diamond': '钻石', 'emerald': '绿宝石', 'lapis_lazuli': '青金石', 'redstone': '红石粉', 'quartz': '下界石英',
    'stick': '木棍', 'bow': '弓', 'arrow': '箭', 'flint_and_steel': '打火石',
    'iron_sword': '铁剑', 'diamond_sword': '钻石剑', 'iron_pickaxe': '铁镐', 'diamond_pickaxe': '钻石镐',
    'apple': '苹果', 'bread': '面包', 'cooked_beef': '牛排', 'cooked_porkchop': '猪排', 'golden_apple': '金苹果',
    'torch': '火把', 'lantern': '灯笼', 'redstone_torch': '红石火把', 'lever': '拉杆', 'tnt': 'TNT',
    'book': '书', 'paper': '纸', 'bucket': '铁桶', 'water_bucket': '水桶', 'lava_bucket': '熔岩桶',
    'milk_bucket': '牛奶桶', 'bone': '骨头', 'string': '线', 'feather': '羽毛', 'leather': '皮革',
    'sugar': '糖', 'wheat': '小麦', 'carrot': '胡萝卜', 'potato': '马铃薯', 'beef': '生牛肉',
    'porkchop': '生猪排', 'egg': '鸡蛋', 'snowball': '雪球', 'ender_pearl': '末影珍珠',
    'experience_bottle': '附魔之瓶', 'iron_nugget': '铁粒', 'gold_nugget': '金粒', 'iron_door': '铁门',
    'oak_door': '橡木门', 'piston': '活塞', 'observer': '侦测器', 'redstone_lamp': '红石灯',
    'iron_helmet': '铁头盔', 'iron_chestplate': '铁胸甲', 'iron_leggings': '铁护腿', 'iron_boots': '铁靴子',
    'diamond_helmet': '钻石头盔', 'diamond_chestplate': '钻石胸甲', 'diamond_leggings': '钻石护腿',
    'diamond_boots': '钻石靴子', 'shield': '盾牌', 'crossbow': '弩', 'trident': '三叉戟',
    'totem_of_undying': '不死图腾', 'name_tag': '命名牌', 'lead': '拴绳', 'saddle': '鞍',
}
def _item_cn(base):
    if base in _ITEM_CN:
        return _ITEM_CN[base]
    if base.endswith('_sword'):
        return base[:-6].replace('_', ' ') + ' 剑'
    if base.endswith('_pickaxe'):
        return base[:-8].replace('_', ' ') + ' 镐'
    if base.endswith('_axe'):
        return base[:-4].replace('_', ' ') + ' 斧'
    return base.replace('_', ' ')

def _item_summary(te):
    """汇总容器 Items -> '物品名×数量，…'（最多 6 种）; 无物品返回 ''"""
    agg = {}
    its = te.get('Items')
    if isinstance(its, list):
        for it in its:
            if not isinstance(it, dict):
                continue
            iid = it.get('id') or it.get('name') or ''
            base = str(iid).lower().split(':')[-1].strip()
            if not base:
                continue
            try:
                cnt = int(it.get('Count', 1) or 1)
            except Exception:
                cnt = 1
            if cnt <= 0:
                cnt = 1
            lbl = _item_cn(base)
            tag = it.get('tag')
            if isinstance(tag, dict):
                dn = tag.get('display')
                if isinstance(dn, dict):
                    cnm = _ntxt(dn.get('Name', ''))
                    if cnm:
                        lbl = cnm
            agg[lbl] = agg.get(lbl, 0) + cnt
    if not agg:
        return ''
    srt = sorted(agg.items(), key=lambda kv: -kv[1])
    parts = []
    for nm2, c in srt[:6]:
        parts.append('%s×%d' % (nm2, c))
    if len(srt) > 6:
        parts.append('等%d种' % len(srt))
    return '，'.join(parts)

def _with_items(te, s):
    """把物品摘要追加到容器标签(换行)"""
    im = _item_summary(te)
    if not im:
        return s
    return (s + '\n' + im) if s else im

def _tile_label(te):
    """返回 (类型短名, 摘要文本)"""
    base = _jbase(te)
    if 'sign' in base:
        lines = _sign_lines(te)
        return '告示牌', (' ⏎ '.join(lines)[:80]) if lines else '（空白告示牌）'
    if 'noteblock' in base or 'note_block' in base:
        try:
            nt = int(te.get('note', 0) or 0) % 25 + 1
        except Exception:
            nt = 1
        return '音符盒', '音高 %d / 25' % nt
    if 'command' in base:
        cmd = str(te.get('Command', '') or '')
        return '命令方块', ('⚡ ' + cmd[:60]) if cmd else '无命令'
    box = {'chest': '箱子', 'trapped_chest': '陷阱箱', 'barrel': '木桶', 'ender_chest': '末影箱'}
    if base in box:
        n = len(te.get('Items') or [])
        nm = _ntxt(te.get('CustomName', ''))
        s = (nm + ' · ') if nm else ''
        s += ('容器 %d 格物品' % n) if n else '空容器'
        return box[base], _with_items(te, s)
    if base in ('furnace', 'lit_furnace', 'blast_furnace', 'smoker'):
        n = len(te.get('Items') or [])
        return {'furnace': '熔炉', 'lit_furnace': '熔炉', 'blast_furnace': '高炉', 'smoker': '烟熏炉'}[base], _with_items(te, ('物品 %d 格' % n) if n else '空')
    if base in ('dispenser', 'dropper'):
        n = len(te.get('Items') or [])
        return {'dispenser': '发射器', 'dropper': '投掷器'}[base], _with_items(te, ('物品 %d 格' % n) if n else '空')
    if base == 'hopper':
        n = len(te.get('Items') or [])
        return '漏斗', _with_items(te, ('物品 %d 格' % n) if n else '空')
    named = {'brewing_stand': '酿造台', 'beacon': '信标', 'enchanting_table': '附魔台',
             'jukebox': '唱片机', 'bell': '钟', 'structure_block': '结构方块', 'skull': '头颅',
             'flower_pot': '花盆', 'spawner': '刷怪笼', 'beehive': '蜂巢', 'bee_nest': '蜂巢',
             'lectern': '讲台', 'campfire': '营火', 'decorated_pot': '饰纹陶罐', 'banner': '旗帜'}
    if base in named:
        sub = ''
        if base == 'spawner':
            sd = te.get('SpawnData')
            if isinstance(sd, dict):
                sub = '生成: ' + _pretty(_jbase(sd))
        elif base == 'skull':
            so = te.get('SkullOwner')
            if isinstance(so, str):
                sub = so
            elif isinstance(so, dict):
                sub = _ntxt(so.get('Name', '')) or str(so.get('Id', '') or '')
        elif base == 'jukebox':
            r = te.get('RecordItem')
            if isinstance(r, dict):
                sub = '唱片: ' + str(r.get('id', '') or '').split(':')[-1]
        elif base in ('beehive', 'bee_nest'):
            sub = '蜜蜂 %d 只' % len(te.get('Bees') or [])
        elif base == 'banner':
            sub = _ntxt(te.get('CustomName', ''))
        nm = _ntxt(te.get('CustomName', ''))
        if base == 'banner' and not sub:
            sub = '（无图案数据）'
        if not sub and nm:
            sub = nm
        return named[base], sub
    nm = _ntxt(te.get('CustomName', ''))
    return _pretty(base), nm

def _entity_label(en):
    base = _jbase(en)
    nm = _ntxt(en.get('CustomName', '')) or _ntxt(en.get('name', ''))
    if not nm and base == 'armor_stand':
        if en.get('Marker'):
            return '盔甲架', '标记(不可见)'
        nm = '盔甲架'
    if not nm and base == 'minecart':
        nm = '矿车'
    sub = nm or ''
    if not sub and isinstance(en.get('Item'), dict):
        it = en['Item'].get('id', '')
        if it:
            sub = '装载: ' + str(it).split(':')[-1]
    return ('实体·' + _pretty(base)) if base not in ('item', 'experience_orb') else _pretty(base), sub

def _scan_schematic(root):
    items = []
    for te in root.get('TileEntities') or root.get('BlockEntities') or []:
        if not isinstance(te, dict):
            continue
        p = _pos3(te)
        if not p:
            continue
        lbl, sub = _tile_label(te)
        items.append({'x': p[0], 'y': p[1], 'z': p[2], 'k': 'b', 't': lbl, 's': sub})
    for en in root.get('Entities') or []:
        if not isinstance(en, dict):
            continue
        p = _pos3(en)
        if not p:
            continue
        lbl, sub = _entity_label(en)
        items.append({'x': p[0], 'y': p[1], 'z': p[2], 'k': 'e', 't': lbl, 's': sub})
    return items

def _litematic_regions(root):
    regions = root.get('Regions') or {}
    if not regions and 'Minecraft' in root:
        mc = root.get('Minecraft')
        if isinstance(mc, dict):
            regions = mc.get('Regions') or {}
    if not regions and isinstance(root.get('Regions'), list):
        regions = {('region_%d' % i): r for (i, r) in enumerate(root['Regions'])}
    if not regions:
        regions = {}
    return regions

def _lm_region_min_xyz(region):
    """轻量重扫 region 内非空气方块, 返回其最小文件坐标; 失败返回 None"""
    try:
        sx, sy, sz = 0, 0, 0
        pos = region.get('Position', [0, 0, 0])
        size = region.get('Size', [0, 0, 0])
        pal = region.get('BlockStatePalette', [])
        states = region.get('BlockStates', [])
        if isinstance(size, dict):
            sz2 = (size.get('x', 0), size.get('y', 0), size.get('z', 0))
        elif isinstance(size, (list, tuple)) and len(size) >= 3:
            sz2 = (size[0], size[1], size[2])
        else:
            return None
        sx, sy, sz = abs(int(sz2[0])), abs(int(sz2[1])), abs(int(sz2[2]))
        if isinstance(pos, dict):
            rx, ry, rz = int(pos.get('x', 0)), int(pos.get('y', 0)), int(pos.get('z', 0))
        elif isinstance(pos, (list, tuple)) and len(pos) >= 3:
            rx, ry, rz = int(pos[0]), int(pos[1]), int(pos[2])
        else:
            rx = ry = rz = 0
        if sx * sy * sz == 0 or not pal:
            return None
        bits = max(2, (len(pal) - 1).bit_length())
        mask = (1 << bits) - 1
        M = 1 << 40
        mn = [M, M, M]
        idx = 0
        for by in range(sy):
            for bz in range(sz):
                for bx in range(sx):
                    bo = idx * bits
                    li = bo // 64
                    bs = bo % 64
                    if li < len(states):
                        v = states[li] & 18446744073709551615
                        val = (v >> bs) & mask
                        if bs + bits > 64 and li + 1 < len(states):
                            v2 = states[li + 1] & 18446744073709551615
                            val |= (v2 << (64 - bs)) & mask
                    else:
                        val = 0
                    idx += 1
                    if val >= len(pal):
                        continue
                    ent = pal[val]
                    nm = ent.get('Name', '') if isinstance(ent, dict) else ''
                    if nm and nm != 'minecraft:air':
                        mn[0] = min(mn[0], rx + bx)
                        mn[1] = min(mn[1], ry + by)
                        mn[2] = min(mn[2], rz + bz)
        if mn[0] == M:
            return None
        return tuple(mn)
    except Exception:
        return None

def _scan_litematic(root):
    items = []
    regions = _litematic_regions(root)
    mn = None
    for rn, region in regions.items():
        if not isinstance(region, dict):
            continue
        m = _lm_region_min_xyz(region)
        if m is None:
            continue
        if mn is None:
            mn = list(m)
        else:
            mn[0] = min(mn[0], m[0]); mn[1] = min(mn[1], m[1]); mn[2] = min(mn[2], m[2])
    if mn is None:
        return []
    for rn, region in regions.items():
        if not isinstance(region, dict):
            continue
        pos = region.get('Position', [0, 0, 0])
        if isinstance(pos, dict):
            rx, ry, rz = int(pos.get('x', 0)), int(pos.get('y', 0)), int(pos.get('z', 0))
        elif isinstance(pos, (list, tuple)) and len(pos) >= 3:
            rx, ry, rz = int(pos[0]), int(pos[1]), int(pos[2])
        else:
            rx = ry = rz = 0
        for te in region.get('BlockEntityList') or region.get('TileEntities') or []:
            if not isinstance(te, dict):
                continue
            p = _pos3(te)
            if not p:
                continue
            lbl, sub = _tile_label(te)
            items.append({'x': p[0] + rx - mn[0], 'y': p[1] + ry - mn[1], 'z': p[2] + rz - mn[2], 'k': 'b', 't': lbl, 's': sub})
        for en in region.get('Entities') or []:
            if not isinstance(en, dict):
                continue
            p = _pos3(en)
            if not p:
                continue
            lbl, sub = _entity_label(en)
            items.append({'x': p[0] + rx - mn[0], 'y': p[1] + ry - mn[1], 'z': p[2] + rz - mn[2], 'k': 'e', 't': lbl, 's': sub})
    return items

def pv_tiles(fn):
    """扫描 /tmp/<fn> 的方块实体/实体; 返回 json {'tiles':[{x,y,z,k,t,s}], 'log':str}"""
    try:
        p = '/tmp/' + fn
        with open(p, 'rb') as f:
            raw = f.read()
        if not raw:
            return json.dumps({'tiles': [], 'log': '空文件'})
        low = fn.lower()
        if low.endswith('.txt'):
            return json.dumps({'tiles': [], 'log': 'txt 无可扫描的方块实体'})
        if raw[:2] == b'PK':
            return json.dumps({'tiles': [], 'log': 'ZIP/MCEdit 结构的 TileEntities 暂未扫描'})
        data = _cv._z13(raw)
        root = _cv._z08(data).read_root()
        if low.endswith('.litematic'):
            items = _scan_litematic(root)
        else:
            items = _scan_schematic(root)
        items.sort(key=lambda o: (o['y'], o['x'], o['z']))
        return json.dumps({'tiles': items, 'log': 'TileEntities/Entities: 共 %d 处' % len(items)})
    except Exception as e:
        return json.dumps({'tiles': [], 'log': '扫描 TileEntities 出错: %s' % str(e)})