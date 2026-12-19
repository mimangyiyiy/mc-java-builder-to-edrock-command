function errorPage(title, desc, status) {
  const html = `<!doctype html><html lang="zh-CN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>
  @font-face{font-family:'pxl';src:url('/lib/pixel-12-latin.woff2') format('woff2');font-display:swap}
  @font-face{font-family:'px';src:url('/lib/pixel-12-zh_hans.woff2') format('woff2');font-display:swap}
  @font-face{font-family:'font';src:url('/lib/字体.ttf') format('truetype');font-display:swap}
  *{margin:0;padding:0;box-sizing:border-box}
  body{background:#0a0a0f;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;font-family:'font','px','pxl','Segoe UI','Microsoft YaHei',sans-serif;color:#fff;background-image:radial-gradient(circle at 50% 35%,#1c2740 0%,#0a0a0f 72%)}
  .panel{width:100%;max-width:420px;background:rgba(22,23,30,.95);border:2px solid #000;border-radius:6px;padding:36px 30px;text-align:center;position:relative;box-shadow:0 0 0 2px rgba(255,255,255,.07),0 22px 60px rgba(0,0,0,.65)}
  .panel::after{content:'';position:absolute;inset:2px;border-radius:5px;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05)}
  .ico{width:58px;height:58px;margin:0 auto 20px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:700;color:#fff;font-family:'pxl','font',sans-serif;background:linear-gradient(#c0392b,#8e2a20);border:2px solid #000;box-shadow:inset 0 2px 0 rgba(255,255,255,.28),inset 0 -3px 0 rgba(0,0,0,.4),0 3px 0 #000}
  .t{font-size:24px;font-weight:700;margin-bottom:10px;color:#fff;text-shadow:2px 2px 0 #000;letter-spacing:1px}
  .d{font-size:14px;line-height:1.75;color:#c4c4cc;margin-bottom:28px}
  .btn{display:inline-block;padding:12px 30px;border-radius:4px;font-size:15px;font-weight:700;cursor:pointer;color:#fff;text-decoration:none;letter-spacing:1px;font-family:'font','px',sans-serif;background:linear-gradient(#3a7d44,#2d6135);border:2px solid #000;box-shadow:inset 0 2px 0 rgba(255,255,255,.22),inset 0 -3px 0 rgba(0,0,0,.45),0 3px 0 #000;transition:.1s}
  .btn:hover{background:linear-gradient(#46934f,#346f3d)}
  .btn:active{transform:translateY(3px);box-shadow:inset 0 2px 0 rgba(255,255,255,.15),inset 0 -1px 0 rgba(0,0,0,.45),0 0 0 #000}
  .footer{position:fixed;bottom:6px;left:0;width:100%;text-align:center;pointer-events:none;font-size:12px;color:rgba(255,255,255,.14);font-family:'font','px',sans-serif}
</style></head>
<body><div class="panel">
  <div class="ico">!</div>
  <div class="t">${title}</div>
  <div class="d">${desc}</div>
  <a class="btn" href="https://api-yiyizhuyehahaha.zh.kg/">返回主页</a>
</div><div class="footer">小逸罒不迷茫</div></body></html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; img-src data:",
    },
  });
}

export async function onRequestGet(context) {
  const { request, env, params } = context;
  const id = params.id;

  if (!id || id.length !== 12) {
    return errorPage('无效的分享链接', '分享链接格式不正确，请检查链接是否完整后重试。', 404);
  }

  const html = await env.PREVIEWS.get(id);

  if (html === null) {
    return errorPage('预览已过期', '该分享链接已过期或不存在。分享预览有效期为 10 分钟，请回到原页面重新生成预览后再分享。', 404);
  }

  
  
  
  
  
  
  
  
  const csp = [
    "default-src 'none'",
    "script-src 'unsafe-inline' 'unsafe-eval' blob: data: https://cdn.jsdelivr.net https://unpkg.com https://registry.npmmirror.com",
    "style-src 'unsafe-inline' data:",
    "img-src data: blob:",
    "font-src data: blob:",
    "connect-src data: blob: https://cdn.jsdelivr.net https://unpkg.com https://registry.npmmirror.com",
    "worker-src blob:",
    "object-src 'none'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
  ].join('; ');
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': csp,
    },
  });
}
