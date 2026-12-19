import json, io, sys, traceback
from pathlib import Path
async def web_convert(fn, sb='dr', sp=1, mode='dual', an='a', ht='h', bt='b', mc=10000, tl='false'):
    b = io.StringIO(); o = sys.stdout; sys.stdout = b
    try:
        bl, w, h, l = parse_building('/tmp/' + fn)
        if not bl: return json.dumps({'error': '未找到方块'})
        cp = compress_blocks(bl, w, l)
        use_unless = mode == 'dual'
        cm = await generate_commands_typed(cp, Path(fn).stem, w, l, use_unless=use_unless, scoreboard_name=sb, speed=int(sp), h_tag=ht, b_tag=bt, max_chars=int(mc), tilted=(not use_unless and tl=='true'), armorstand_name=an)
        return json.dumps({'commands': '\n'.join(cm), 'log': b.getvalue(), 'blocks': len(bl), 'compressed': len(cp), 'total_cmds': len(cm), 'width': w, 'height': h, 'length': l})
    except Exception as e:
        return json.dumps({'error': str(e), 'trace': traceback.format_exc()})
    finally:
        sys.stdout = o