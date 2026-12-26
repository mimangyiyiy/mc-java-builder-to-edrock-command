import os
import json
import hashlib
import io

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SKIP_DIRS = {'.git', '.wrangler', 'site', 'node_modules', '__pycache__', 'tools'}
SKIP_FILES = {
    'wrangler.toml', '.assetsignore', '.gitignore', '.nojekyll', 'CNAME',
    'manifest.json', 'version.json', 'robots.txt', 'sitemap.xml',
    'README.md', 'LICENSE',
}

EXT_KIND = {
    '.html': 'doc', '.htm': 'doc', '.js': 'core', '.mjs': 'core', '.css': 'core',
    '.json': 'core', '.mcmeta': 'core', '.py': 'core', '.wasm': 'core',
    '.zip': 'core', '.ttf': 'core', '.otf': 'core', '.woff2': 'core', '.woff': 'core',
    '.png': 'asset', '.jpg': 'asset', '.jpeg': 'asset', '.gif': 'asset',
    '.svg': 'asset', '.ico': 'asset', '.webp': 'asset', '.txt': 'asset',
    '.xml': 'asset', '.map': 'asset',
}


def sha(path):
    h = hashlib.sha1()
    with open(path, 'rb') as f:
        while True:
            b = f.read(262144)
            if not b:
                break
            h.update(b)
    return h.hexdigest()[:12]


def main():
    files = []
    hashes = {}
    kinds = {}
    total = 0
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if d not in SKIP_DIRS]
        for f in fn:
            full = os.path.join(dp, f)
            rel = './' + os.path.relpath(full, ROOT).replace(os.sep, '/')
            if os.path.basename(rel) in SKIP_FILES:
                continue
            if not os.path.isfile(full):
                continue
            ext = os.path.splitext(f)[1].lower()
            kind = EXT_KIND.get(ext, 'core')
            size = os.path.getsize(full)
            files.append(rel)
            hashes[rel] = sha(full)
            kinds[rel] = kind
            total += size

    priority = [
        './index.html', './app.js', './sw.js', './pwa.js', './mount.js',
        './style.css', './manifest.json', './version.json', './design-system.css',
    ]

    def rank(p):
        if p in priority:
            return (0, priority.index(p))
        if p.startswith('./pyodide/'):
            return (1, 0)
        if p.startswith('./lib/'):
            return (2, 0)
        if p.startswith('./py/'):
            return (3, 0)
        if p.startswith('./mcdata/'):
            return (4, 0)
        if p.startswith('./block/'):
            return (5, 0)
        return (6, 0)

    files.sort(key=rank)
    core = [p for p in files if kinds[p] == 'core']
    asset = [p for p in files if kinds[p] == 'asset']

    with io.open(os.path.join(ROOT, 'version.json'), encoding='utf-8') as f:
        ver = json.load(f).get('v', '0')

    out = {
        'v': ver,
        'files': files,
        'hashes': hashes,
        'core': core,
        'asset': asset,
        'total': len(files),
        'bytes': total,
    }
    path = os.path.join(ROOT, 'manifest.json')
    with io.open(path, 'w', encoding='utf-8', newline='') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))

    print('版本        :', ver)
    print('条目总数    :', len(files))
    print('核心文件    :', len(core))
    print('静态资源    :', len(asset))
    print('总体积      : %.1f MB' % (total / 1048576))
    print('manifest大小: %.1f KB' % (os.path.getsize(path) / 1024))
    print('贴图条目    :', sum(1 for p in files if p.lower().endswith('.png')))


if __name__ == '__main__':
    main()
