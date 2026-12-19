


const SHARDS = 8;
const PREFIX = 'stats:visit:';

function shardKey(i) {
  return PREFIX + i;
}

async function readTotal(env) {
  const jobs = [];
  for (let i = 0; i < SHARDS; i++) jobs.push(env.PREVIEWS.get(shardKey(i)));
  const vals = await Promise.all(jobs);
  let total = 0;
  for (const v of vals) total += parseInt(v || '0', 10) || 0;
  return total;
}

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch (e) {
    return false;
  }
}

export function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}

export async function onRequestGet(context) {
  try {
    const count = await readTotal(context.env);
    return jsonResponse({ count: count });
  } catch (e) {
    return jsonResponse({ error: '读取失败: ' + e.message, count: 0 }, 500);
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    if (!sameOrigin(request)) {
      return jsonResponse({ error: '跨站计数已拒绝' }, 403);
    }
    const i = Math.floor(Math.random() * SHARDS);
    const key = shardKey(i);
    const cur = parseInt((await env.PREVIEWS.get(key)) || '0', 10) || 0;
    await env.PREVIEWS.put(key, String(cur + 1));
    const count = await readTotal(env);
    return jsonResponse({ count: count });
  } catch (e) {
    return jsonResponse({ error: '计数失败: ' + e.message, count: 0 }, 500);
  }
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
