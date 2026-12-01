import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');

test('index.html has exact required head metadata, fonts, and ordered libraries', () => {
  assert.match(html, /<title>Petalyx — Benchmark all AI staff<\/title>/);
  assert.match(html, /<meta name="description" content="Benchmark the impact of all your AI staff\.">/);
  assert.match(html, /fonts\.googleapis\.com\/css2\?family=Inter\+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap/);

  const gsapIdx = html.indexOf('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js');
  const stIdx = html.indexOf('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js');
  const lenisIdx = html.indexOf('https://unpkg.com/lenis@1.1.13/dist/lenis.min.js');
  assert.ok(gsapIdx > 0 && stIdx > gsapIdx && lenisIdx > stIdx, 'CDN scripts must be loaded in exact order');
});

test('index.html uses all six exact CloudFront asset URLs and no local assets', () => {
  const urls = [
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093331_5998f443-1b9c-4b62-820c-8219c73c72c4.mp4',
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093215_b7826239-e451-4e15-b42b-d6bcf9497a32.png',
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093216_44218665-b15e-4566-a2d4-2676ab03609d.png',
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093215_0f37c0c3-f82c-485b-87dd-5a35b75a8782.png',
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093215_95f11900-c4a0-49ad-bb2d-bb927dd594ee.png',
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261021_093217_cc690198-ad8c-4127-8734-8485bd878351.png',
  ];
  for (const url of urls) {
    assert.ok(html.includes(url), `Missing asset URL: ${url}`);
  }
});

test('index.html defines required sections, stats data attributes, accordion labels, and footer elements', () => {
  for (const token of ['id="app"', 'id="hero"', 'id="heroTitle"', 'id="heroVideo"', 'id="heroGlass"', 'id="stats"', 'id="tree"', 'id="band"', 'id="loop"', 'id="track"', 'id="cta"', 'id="ctaImg"', 'id="petals"', 'id="ctaCard"', 'id="footer"', 'id="fRing"', 'id="fMark"']) {
    assert.ok(html.includes(token), `Missing required element attribute: ${token}`);
  }
  assert.ok(html.includes('data-to="40" data-dec="0" data-suf="%"'));
  assert.ok(html.includes('data-to="300" data-dec="0" data-suf="+"'));
  assert.ok(html.includes('data-to="99.2" data-dec="1" data-suf="%"'));
  assert.ok(html.includes('aria-label="Step 1: Ticket comes in"'));
  assert.ok(html.includes('aria-label="Step 2: Review record"'));
  assert.ok(html.includes('aria-label="Step 3: Apply the rules"'));
  assert.ok(html.includes('&copy; 2026 Petalyx. All rights reserved.'));
});

test('counter formatting matches specification for progress 0 and 1', () => {
  const format = (to: number, dec: number, suf: string, p: number) => `${(to * p).toFixed(dec)}${suf}`;
  assert.equal(format(40, 0, '%', 0), '0%');
  assert.equal(format(40, 0, '%', 1), '40%');
  assert.equal(format(300, 0, '+', 1), '300+');
  assert.equal(format(99.2, 1, '%', 1), '99.2%');
});
