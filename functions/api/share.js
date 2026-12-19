

export function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Content-Encoding',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const contentEncoding = request.headers.get('Content-Encoding');
    let body;
    if (contentEncoding === 'gzip') {
      const decompressed = request.body.pipeThrough(new DecompressionStream('gzip'));
      body = await new Response(decompressed).text();
      body = JSON.parse(body);
    } else {
      body = await request.json();
    }

    const html = body.html;
    const filename = body.filename || 'building';

    if (!html || typeof html !== 'string') {
      return jsonResponse({ error: '缺少 html 字段' }, 400);
    }

    
    
    
    if (!isPreviewPage(html)) {
      return jsonResponse({ error: '内容格式不是本站生成的预览页' }, 422);
    }

    if (html.length > 10 * 1024 * 1024) {
      return jsonResponse({ error: '预览文件太大 (超过 10MB)' }, 413);
    }

    const key = generateKey();

    await env.PREVIEWS.put(key, html, {
      expirationTtl: 600,
      metadata: { filename, created: Date.now() },
    });

    const shareUrl = `/share/${key}`;

    return jsonResponse({
      url: shareUrl,
      id: key,
      filename: filename,
      expiresIn: 600,
    });
  } catch (e) {
    return jsonResponse({ error: '上传失败: ' + e.message }, 500);
  }
}

function isPreviewPage(html) {
  if (typeof html !== 'string' || html.length < 500) return false;
  if (!html.trimStart().toLowerCase().startsWith('<!doctype html')) return false;
  
  if (html.indexOf('<canvas id="c"') < 0) return false;
  if (html.indexOf('__MCGZ=') < 0) return false;
  if (html.indexOf('MC建筑 3D预览') < 0) return false;
  return true;
}

function generateKey() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 12; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
