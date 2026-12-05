const assert = require('node:assert/strict');
const http = require('node:http');
const test = require('node:test');
const server = require('./server');

function request(path) {
  const address = server.address();

  return new Promise((resolve, reject) => {
    const req = http.get({
      hostname: '127.0.0.1',
      port: address.port,
      path
    }, (response) => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', (chunk) => { body += chunk; });
      response.on('end', () => {
        resolve({ statusCode: response.statusCode, body: JSON.parse(body) });
      });
    });

    req.on('error', reject);
  });
}

async function startServer(t) {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
}

test('GET /health reports that the service is healthy', async (t) => {
  await startServer(t);
  const response = await request('/health');
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('GET /hello returns a greeting', async (t) => {
  await startServer(t);
  const response = await request('/hello');
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.body, { message: 'Hello, world!' });
});

test('unknown endpoints return HTTP 404', async (t) => {
  await startServer(t);
  const response = await request('/unknown');
  assert.equal(response.statusCode, 404);
  assert.deepEqual(response.body, { error: 'Not found' });
});
