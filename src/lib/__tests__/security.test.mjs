import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeJsonLd,
  getClientIp,
  isSameOriginRequest,
  isStrongAdminSecret,
  sanitizeNextPath,
} from '../security.ts';
import { isRateLimited, resetRateLimitStore } from '../rate-limit.ts';

test('sanitizeNextPath blocks open redirects, backslashes, control chars, and encoded slashes', () => {
  assert.equal(sanitizeNextPath('/paket-harga'), '/paket-harga');
  assert.equal(sanitizeNextPath('/pesan?paket=business#ringkasan'), '/pesan?paket=business#ringkasan');
  assert.equal(sanitizeNextPath(['/pesanan-saya', '//evil.com']), '/pesanan-saya');

  const malicious = [
    undefined,
    '',
    'https://evil.com',
    '//evil.com',
    '/\\evil.com',
    '/\\\\evil.com',
    '/\tevil.com',
    '/\nevil.com',
    '/\x00evil.com',
    '/%2f/evil.com',
    '/%2Fevil.com',
    '/%5cevil.com',
    '/%5Cevil.com',
    'javascript:alert(1)',
  ];

  for (const input of malicious) {
    assert.equal(sanitizeNextPath(input), '/paket-harga', `failed for ${JSON.stringify(input)}`);
  }
});

test('getClientIp trusts Vercel header over spoofable X-Forwarded-For and avoids shared unknown bucket', () => {
  const vercelReq = new Request('https://example.com/api/auth/login', {
    headers: {
      'x-forwarded-for': '9.9.9.9',
      'x-vercel-forwarded-for': '203.0.113.10, 10.0.0.1',
    },
  });
  assert.equal(getClientIp(vercelReq), '203.0.113.10');

  const realIpReq = new Request('https://example.com/api/auth/login', {
    headers: {
      'x-forwarded-for': '9.9.9.9',
      'x-real-ip': '203.0.113.20',
    },
  });
  assert.equal(getClientIp(realIpReq), '203.0.113.20');

  const xffOnlyReq = new Request('https://example.com/api/auth/login', {
    headers: {
      'x-forwarded-for': '1.1.1.1, 203.0.113.30',
    },
  });
  assert.equal(getClientIp(xffOnlyReq), '203.0.113.30');

  const noHeaderReq = new Request('https://example.com/api/auth/login');
  assert.equal(getClientIp(noHeaderReq), null);
});

test('isSameOriginRequest rejects cross-origin, null origin, and cross-site fetch metadata', () => {
  const valid = new Request('https://example.com/api/discounts/claim', {
    method: 'POST',
    headers: { host: 'example.com', origin: 'https://example.com', 'sec-fetch-site': 'same-origin' },
  });
  assert.equal(isSameOriginRequest(valid), true);

  const validForwarded = new Request('http://127.0.0.1:3000/api/discounts/claim', {
    method: 'POST',
    headers: {
      host: '127.0.0.1:3000',
      'x-forwarded-host': 'nextweb.vercel.app',
      origin: 'https://nextweb.vercel.app',
    },
  });
  assert.equal(isSameOriginRequest(validForwarded), true);

  const crossOrigin = new Request('https://example.com/api/discounts/claim', {
    method: 'POST',
    headers: { host: 'example.com', origin: 'https://evil.example' },
  });
  assert.equal(isSameOriginRequest(crossOrigin), false);

  const nullOrigin = new Request('https://example.com/api/discounts/claim', {
    method: 'POST',
    headers: { host: 'example.com', origin: 'null' },
  });
  assert.equal(isSameOriginRequest(nullOrigin), false);

  const crossSiteFetch = new Request('https://example.com/api/discounts/claim', {
    method: 'POST',
    headers: { host: 'example.com', 'sec-fetch-site': 'cross-site' },
  });
  assert.equal(isSameOriginRequest(crossSiteFetch), false);

  const cliNoHeaders = new Request('http://localhost:3000/api/discounts/claim', {
    method: 'POST',
    headers: { host: 'localhost:3000' },
  });
  assert.equal(isSameOriginRequest(cliNoHeaders), true);
});

test('escapeJsonLd neutralizes script breakouts and JS line terminators while preserving valid JSON', () => {
  const payload = {
    name: 'Test </script><script>alert(1)</script> & "\u2028\u2029',
  };
  const serialized = escapeJsonLd(payload);
  assert.equal(serialized.includes('<'), false);
  assert.equal(serialized.includes('>'), false);
  assert.equal(serialized.includes('&'), false);
  assert.equal(serialized.includes('\u2028'), false);
  assert.equal(serialized.includes('\u2029'), false);
  assert.deepEqual(JSON.parse(serialized), payload);
});

test('isRateLimited enforces window limit and bounds store size under key flooding', () => {
  resetRateLimitStore();
  const base = 1_700_000_000_000;
  for (let i = 0; i < 5; i++) {
    assert.equal(isRateLimited('ip:1.2.3.4', base + i), false);
  }
  assert.equal(isRateLimited('ip:1.2.3.4', base + 10), true);
  assert.equal(isRateLimited('ip:1.2.3.4', base + 10 * 60 * 1000 + 1), false);

  for (let i = 0; i < 12_000; i++) {
    isRateLimited(`flood:${i}`, base + i);
  }
  assert.equal(isRateLimited('flood:fresh', base + 12_001), false);
});

test('isStrongAdminSecret rejects placeholders and short strings', () => {
  assert.equal(isStrongAdminSecret(''), false);
  assert.equal(isStrongAdminSecret('short-secret'), false);
  assert.equal(isStrongAdminSecret('ganti-dengan-secret-acak-minimal-32-karakter'), false);
  assert.equal(isStrongAdminSecret('dev-nextweb-admin-secret-key-change-me'), false);
  assert.equal(isStrongAdminSecret('a9f3c2e1b8d47065f123456789abcdef0123456789abcdef'), true);
});
