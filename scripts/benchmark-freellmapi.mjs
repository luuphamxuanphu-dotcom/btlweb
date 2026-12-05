// Chạy thủ công sau khi đã xác minh ứng dụng; cấp FREELLMAPI_KEY qua môi trường an toàn.
// Chỉ gửi chuỗi thử công khai; không đọc mã nguồn hoặc dữ liệu người học.
const baseUrl = process.env.FREELLMAPI_URL || 'http://127.0.0.1:31415/v1';
const apiKey = process.env.FREELLMAPI_KEY;
const model = process.argv[2] || 'auto';
const timeoutMs = 30000;

if (!apiKey) {
  console.error('Thiếu FREELLMAPI_KEY. Không đặt khóa trong lệnh hoặc tệp dự án.');
  process.exitCode = 2;
} else {
  const results = [];
  const headers = { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' };

  // Mỗi phép thử có timeout hữu hạn và một request duy nhất để tôn trọng quota.
  async function check(id, path, body, verify) {
    const start = performance.now();
    try {
      const response = await fetch(`${baseUrl}${path}`, {
        method: body ? 'POST' : 'GET',
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(timeoutMs),
      });
      const raw = await response.text();
      let data;
      try { data = JSON.parse(raw); } catch { data = null; }
      const ok = response.ok && verify(data, raw);
      results.push({ id, model, ok, status: response.status, latencyMs: Math.round(performance.now() - start), error: ok ? null : (data?.error?.code || data?.error?.type || 'invalid_response') });
    } catch (error) {
      results.push({ id, model, ok: false, status: null, latencyMs: Math.round(performance.now() - start), error: error.name === 'TimeoutError' ? 'timeout' : 'connection_error' });
    }
  }

  const chat = (content, extra = {}) => ({ model, messages: [{ role: 'user', content }], stream: false, ...extra });
  const answer = (data) => typeof data?.choices?.[0]?.message?.content === 'string';

  await check('T01-models', '/models', null, (data) => Array.isArray(data?.data));
  await check('T02-chat', '/chat/completions', chat('Reply with the word OK.'), answer);
  await check('T04-json', '/chat/completions', chat('Return only JSON: {"ok":true}', { response_format: { type: 'json_object' } }), (data) => {
    if (!answer(data)) return false;
    try { return JSON.parse(data.choices[0].message.content).ok === true; } catch { return false; }
  });
  await check('T05-js-analysis', '/chat/completions', chat('In one sentence, explain what Array.prototype.map does in JavaScript.'), answer);
  await check('T07-tool-call', '/chat/completions', chat('Call the calculator to add 2 and 3.', {
    tools: [{ type: 'function', function: { name: 'calculator', description: 'Add two numbers.', parameters: { type: 'object', properties: { a: { type: 'number' }, b: { type: 'number' } }, required: ['a', 'b'] } } }],
    tool_choice: 'required',
  }), (data) => Array.isArray(data?.choices?.[0]?.message?.tool_calls) && data.choices[0].message.tool_calls.length > 0);

  // Streaming dùng bộ đọc riêng; chỉ xác nhận nhận được delta và [DONE].
  const start = performance.now();
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, { method: 'POST', headers, body: JSON.stringify(chat('Reply with OK.', { stream: true })), signal: AbortSignal.timeout(timeoutMs) });
    const raw = await response.text();
    results.push({ id: 'T03-stream', model, ok: response.ok && raw.includes('data: ') && raw.includes('[DONE]'), status: response.status, latencyMs: Math.round(performance.now() - start), error: response.ok ? null : 'http_error' });
  } catch (error) {
    results.push({ id: 'T03-stream', model, ok: false, status: null, latencyMs: Math.round(performance.now() - start), error: error.name === 'TimeoutError' ? 'timeout' : 'connection_error' });
  }

  // T06 và T08–T12 cần fixture/sandbox agent riêng; không đánh dấu đạt khi chưa chạy.
  for (const id of ['T06-code-test', 'T08-read-file', 'T09-edit-file', 'T10-run-test', 'T11-context', 'T12-recovery']) {
    results.push({ id, model, ok: null, status: 'not_run', latencyMs: null, error: null });
  }
  console.log(JSON.stringify({ testedAt: new Date().toISOString(), baseUrl, results }, null, 2));
}
