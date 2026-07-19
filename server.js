const http = require('http');

const html = (email) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CF Access Demo</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0F1117;color:#EEEEF0;font-family:system-ui,-apple-system,sans-serif;min-height:100vh;display:grid;place-items:center;padding:2rem}
.card{max-width:480px;width:100%;background:#161B27;border:1px solid #1F2937;border-radius:1rem;padding:2.5rem}
.label{font-size:.65rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#6B7280;margin-bottom:.5rem}
.badge{display:inline-flex;align-items:center;gap:.5rem;background:#1E293B;border:1px solid #334155;border-radius:2rem;padding:.4rem 1rem;margin-bottom:2rem}
.dot{width:8px;height:8px;border-radius:50%;background:#22C55E;flex-shrink:0;box-shadow:0 0 6px #22C55E}
.email{font-size:.95rem;color:#E2E8F0;font-family:ui-monospace,monospace}
h1{font-size:1.5rem;font-weight:700;letter-spacing:-.02em;margin-bottom:.5rem}
.sub{font-size:.85rem;color:#6B7280;margin-bottom:2rem}
.row{display:flex;justify-content:space-between;align-items:center;padding:.75rem 0;border-bottom:1px solid #1F2937;font-size:.82rem}
.row:last-child{border-bottom:none}
.row-key{color:#6B7280}
.row-val{color:#E2E8F0;font-family:ui-monospace,monospace;font-size:.78rem}
</style>
</head>
<body>
<div class="card">
  <p class="label">Cloudflare Access</p>
  <h1>You're authenticated</h1>
  <p class="sub">Identity verified via Cloudflare Access</p>
  <div class="badge">
    <span class="dot"></span>
    <span class="email">${email}</span>
  </div>
  <div class="row"><span class="row-key">Header</span><span class="row-val">cf-access-authenticated-user-email</span></div>
  <div class="row"><span class="row-key">Value</span><span class="row-val">${email}</span></div>
  <div class="row"><span class="row-key">Status</span><span class="row-val" style="color:#22C55E">Access granted</span></div>
</div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const email = req.headers['cf-access-authenticated-user-email'] || 'no header present';
  const body = html(email);
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
});

server.listen(3000, () => console.log('Listening on :3000'));
