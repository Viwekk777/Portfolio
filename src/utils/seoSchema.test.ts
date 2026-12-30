import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildPortfolioJsonLd, SEO_CONFIG } from './seoSchema';
import { PORTFOLIO_IDENTITY, SELECTED_PROJECTS, SERVICES_LIST } from '../data/portfolioData';

test('SEO title and meta description follow recommended search snippet lengths', () => {
  assert.ok(
    SEO_CONFIG.title.length >= 30 && SEO_CONFIG.title.length <= 60,
    `Expected title length 30..60, got ${SEO_CONFIG.title.length}`
  );
  assert.ok(
    SEO_CONFIG.description.length >= 120 && SEO_CONFIG.description.length <= 160,
    `Expected description length 120..160, got ${SEO_CONFIG.description.length}`
  );
  assert.ok(
    !PORTFOLIO_IDENTITY.roleSummary.toLowerCase().includes('woocommerce'),
    'Hero roleSummary must not contain WooCommerce'
  );
});

test('Structured JSON-LD graph stays aligned with portfolio services and projects', () => {
  const schema = buildPortfolioJsonLd();
  const personNode = schema['@graph'][0] as {
    jobTitle: string;
    sameAs: string[];
  };
  const serviceNode = schema['@graph'][1] as {
    hasOfferCatalog: { itemListElement: Array<{ itemOffered: { name: string } }> };
  };
  const projectNode = schema['@graph'][2] as {
    itemListElement: Array<{ item: { url: string } }>;
  };

  assert.equal(SERVICES_LIST.length, 5);
  assert.equal(personNode.jobTitle, 'WordPress, PHP & JavaScript Developer');
  assert.deepEqual(personNode.sameAs, ['https://github.com/Viwekk777']);
  assert.equal(
    serviceNode.hasOfferCatalog.itemListElement.length,
    SERVICES_LIST.length
  );
  assert.equal(projectNode.itemListElement.length, SELECTED_PROJECTS.length);
  assert.equal(
    projectNode.itemListElement[0].item.url,
    'https://nova.bibeklamsal.tech'
  );
  assert.equal(
    projectNode.itemListElement[1].item.url,
    'https://nepalstay.bibeklamsal.tech'
  );
});

test('index.html embeds matching canonical, OpenGraph, and JSON-LD schema', () => {
  const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
  assert.ok(html.includes('<link rel="canonical" href="https://bibeklamsal.tech/" />'));
  assert.ok(html.includes('property="og:site_name" content="bibeklamsal.tech"'));
  assert.ok(html.includes('name="twitter:title"'));
  assert.ok(html.includes('type="application/ld+json"'));
  assert.ok(html.includes('WordPress, PHP &amp; JavaScript Developer'));
  assert.ok(html.includes('https://github.com/Viwekk777'));
  assert.ok(!html.includes('GEO Specialist'));
  assert.ok(!html.includes('3D Design'));
});
