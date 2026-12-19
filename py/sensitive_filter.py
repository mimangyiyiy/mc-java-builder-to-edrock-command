# -*- coding: utf-8 -*-
# 敏感词过滤器（所有词均可编辑：内置默认 + 用户词表，由前端注入）
# - 词表里每行一个词：
#     * 普通文本  -> 按字面量匹配（忽略大小写）
#     * /regex/   -> 按正则匹配（忽略大小写）
#     * # 开头    -> 注释，跳过
#     * !词       -> 白名单（该词出现时强制不屏蔽）
# - 内置默认含网易同步的数字/英文敏感词（见 py/sens_synced.txt），前端会合并进可编辑列表
#
# 两套匹配：
#   contains(text)        普通文本匹配（方块名/文本/URL 等），使用全部正则
#   contains_number(v)    坐标/计分板数字规避，仅使用「具体数字」正则 + 数字词，
#                         自动排除会误伤大坐标的宽泛正则（如 5-10 位数字、手机号、IP）
import re

# 内置敏感词默认（可在界面编辑；前端会合并网易同步词库并存入 localStorage）
# 注：不再内置中文默认词，仅保留网易同步的数字/英文词库（见 py/sens_synced.txt）
BUILTIN_WORDS = []

# 以下两个由前端注入（内置敏感词弹窗 / 用户词表 form.sens）
USER_WORDS = []
# 编译缓存: (whitelist_pats, text_pats, number_pats)
_EXTRA_CACHE = None


def set_words(builtin=None, user=None):
    """前端调用：更新词表并清缓存（改动立即生效，无需改 converter.py）"""
    global BUILTIN_WORDS, USER_WORDS, _EXTRA_CACHE
    if builtin is not None:
        BUILTIN_WORDS = list(builtin)
    if user is not None:
        USER_WORDS = list(user)
    _EXTRA_CACHE = None


def _estimate_max_digit_run(pat):
    """估算正则最多能连续匹配多少位数字；若含字母(非转义)返回 -1(当作纯文本正则)"""
    # 去掉转义字符(含 \d 的 d 等)后再判断是否含字母
    stripped = re.sub(r'\\.', '', pat)
    if re.search(r'[A-Za-z]', stripped):
        return -1
    # 把前后顾/非捕获组近似成普通组
    p = re.sub(r'\(\?[=!<:]', '(', pat)
    p = p.replace('(?:', '(')
    best = 0
    cur = 0
    i = 0
    n = len(p)
    while i < n:
        c = p[i]
        if c == '\\' and i + 1 < n:
            nxt = p[i + 1]
            if nxt in 'dD':
                q, i = _quant_max(p, i + 2)
                cur += q
            else:
                best = max(best, cur)
                cur = 0
                i += 2
            continue
        if c == '[':
            j = p.find(']', i)
            if j == -1:
                break
            cls = p[i:j + 1]
            if re.fullmatch(r'\[\^?[\d\-]+\]', cls):
                q, i = _quant_max(p, j + 1)
                cur += q
            else:
                best = max(best, cur)
                cur = 0
                i = j + 1
            continue
        if c.isdigit():
            q, i = _quant_max(p, i + 1)
            cur += q
            continue
        # 其他字符断位数
        best = max(best, cur)
        cur = 0
        i += 1
    best = max(best, cur)
    return best


def _quant_max(pat, idx):
    """返回 (最大重复次数, 下一个位置)"""
    if idx < len(pat) and pat[idx] == '{':
        m = re.match(r'\{\d+(?:,\d*)?\}', pat[idx:])
        if m:
            inner = m.group(0)[1:-1]
            if ',' in inner:
                hi = int((inner.split(',')[1] or inner.split(',')[0]) or '0')
            else:
                hi = int(inner)
            return hi, idx + len(m.group(0))
    if idx < len(pat) and pat[idx] in '+*':
        return 99, idx + 1
    return 1, idx


def _compile_extra():
    global _EXTRA_CACHE
    wl, text_pats, num_pats = [], [], []

    def _num_rx(pat):
        # 坐标/计分板场景：数字按「完整数字 token」匹配（带数字边界），
        # 避免单个数字词(如 7) 误伤 17/70/107 等大量坐标/计分板值，
        # 仅当数值「正好等于」敏感数字时才命中。
        # 若原正则已自带环视(?< /(?<! /(?= /(?! 则原样使用。
        if re.search(r'\(\?[<!=]', pat):
            return re.compile(pat, re.IGNORECASE)
        return re.compile('(?<![0-9])' + pat + '(?![0-9])', re.IGNORECASE)

    for w in list(BUILTIN_WORDS) + list(USER_WORDS):
        w = (w or '').strip()
        if not w or w.startswith('#'):
            continue
        if w.startswith('!'):
            ww = w[1:].strip()
            if ww:
                try:
                    wl.append(re.compile('(?i)' + re.escape(ww)))
                except re.error:
                    pass
            continue
        if w.startswith('/'):
            # 形如 /regex/ 或 /regex/i（末尾可带正则标志 i/g/m/s/u/y）
            m = re.match(r'^/(.+)/([a-z]*)$', w, re.DOTALL)
            if not m or not m.group(1):
                continue
            inner = m.group(1)
            flags = m.group(2)
            flagval = re.IGNORECASE if 'i' in flags else 0
            try:
                rx = re.compile(inner, re.IGNORECASE | flagval)
            except re.error:
                continue
            run = _estimate_max_digit_run(inner)
            if run < 0:
                # 含字母的纯文本正则（如 URL），只用于文本匹配
                text_pats.append(rx)
            elif run <= 4:
                # 具体数字（≤4 位）：坐标/计分板规避 + 文本匹配 都可用
                text_pats.append(rx)
                num_pats.append(_num_rx(inner))
            else:
                # 宽泛大数正则（如 5-10 位、手机号）：仅文本匹配，不用于坐标规避
                text_pats.append(rx)
            continue
        # 普通文本词
        try:
            rx = re.compile('(?i)' + re.escape(w))
        except re.error:
            continue
        text_pats.append(rx)
        if w.isdigit():
            # 数字词在坐标/计分板场景按完整数字匹配，避免子串误伤
            num_pats.append(_num_rx(re.escape(w)))
    _EXTRA_CACHE = (wl, text_pats, num_pats)


class SensitiveFilter:
    def contains(self, text):
        if not text:
            return False
        if _EXTRA_CACHE is None:
            _compile_extra()
        wl, text_pats, num_pats = _EXTRA_CACHE
        for rx in wl:
            if rx.search(text):
                return False
        for rx in text_pats:
            if rx.search(text):
                return True
        return False

    def contains_number(self, v):
        """坐标/计分板数字规避：数值 v 是否命中敏感数字（用户加的数字词或具体数字正则）。
        白名单/宽泛大数正则不在此处理，避免误伤正常坐标。"""
        s = str(v)
        if _EXTRA_CACHE is None:
            _compile_extra()
        wl, text_pats, num_pats = _EXTRA_CACHE
        for rx in wl:
            if rx.search(s):
                return False
        for rx in num_pats:
            if rx.search(s):
                return True
        return False

    def count(self):
        if _EXTRA_CACHE is None:
            _compile_extra()
        return len(_EXTRA_CACHE[1])
