/**
 * End-to-End API Routes Integration Test
 * Boots express app on an ephemeral port and tests endpoints via native http requests
 */

const http = require('http');
const assert = require('assert');
const app = require('../src/app');
const { generateToken } = require('../src/middleware/authMiddleware');

function makeRequest(server, options, postData = null) {
  return new Promise((resolve, reject) => {
    const port = server.address().port;
    const reqOptions = {
      hostname: '127.0.0.1',
      port,
      path: options.path,
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    };

    const req = http.request(reqOptions, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, body: parsed, headers: res.headers });
        } catch {
          resolve({ status: res.statusCode, body: data, headers: res.headers });
        }
      });
    });

    req.on('error', (err) => reject(err));

    if (postData) {
      req.write(typeof postData === 'string' ? postData : JSON.stringify(postData));
    }
    req.end();
  });
}

async function runIntegrationTests() {
  console.log('====================================================');
  console.log('🌐 RUNNING HTTP API INTEGRATION TESTS');
  console.log('====================================================\n');

  // Start app on ephemeral port (port 0)
  const server = app.listen(0);
  let passed = 0;
  let total = 0;

  async function test(name, fn) {
    total++;
    try {
      await fn();
      console.log(`✅ [HTTP PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`❌ [HTTP FAIL] ${name}`);
      console.error(`   Error: ${err.message}`);
    }
  }

  try {
    // 1. Health and Discovery checks
    await test('GET / returns 200 service discovery info', async () => {
      const res = await makeRequest(server, { path: '/', method: 'GET' });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.status, 'UP');
      assert.strictEqual(res.body.name, 'Liquor Budget App Backend API');
    });

    await test('GET /health returns 200 UP', async () => {
      const res = await makeRequest(server, { path: '/health', method: 'GET' });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.status, 'UP');
    });

    await test('GET /api/health returns 200 UP', async () => {
      const res = await makeRequest(server, { path: '/api/health', method: 'GET' });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.status, 'UP');
    });

    // 2. Auth Send OTP validation
    await test('POST /api/auth/send-otp validates phone number', async () => {
      const resInvalid = await makeRequest(server, { path: '/api/auth/send-otp', method: 'POST' }, { phone: '123' });
      assert.strictEqual(resInvalid.status, 400);

      const resValid = await makeRequest(server, { path: '/api/auth/send-otp', method: 'POST' }, { phone: '9876543210' });
      assert.strictEqual(resValid.status, 200);
      assert.strictEqual(resValid.body.success, true);
      assert.strictEqual(resValid.body.otp, '1234');
    });

    // 3. Auth Verify OTP dummy check
    await test('POST /api/auth/verify-otp rejects invalid code', async () => {
      const res = await makeRequest(server, { path: '/api/auth/verify-otp', method: 'POST' }, { phone: '9876543210', otp: '9999' });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.body.success, false);
    });

    // 4. Protected Route without token returns 401
    await test('GET /api/budget/dashboard returns 401 Unauthorized without token', async () => {
      const res = await makeRequest(server, { path: '/api/budget/dashboard', method: 'GET' });
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.body.success, false);
    });

    // 5. 404 handler for unknown route
    await test('GET /api/unknown-endpoint returns 404', async () => {
      const res = await makeRequest(server, { path: '/api/unknown-endpoint', method: 'GET' });
      assert.strictEqual(res.status, 404);
      assert.strictEqual(res.body.success, false);
    });

    console.log('\n====================================================');
    console.log(`HTTP INTEGRATION: ${passed} / ${total} tests passed`);
    console.log('====================================================\n');
  } finally {
    server.close();
  }

  if (passed !== total) {
    process.exit(1);
  }
}

runIntegrationTests().catch((err) => {
  console.error('Fatal error during integration tests:', err);
  process.exit(1);
});
