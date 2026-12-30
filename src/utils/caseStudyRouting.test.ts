import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildCaseStudyHash,
  findProjectBySlug,
  getDocumentTitleForView,
  parseCaseStudySlug,
} from './caseStudyRouting';
import { PROFILE_PHOTO, SELECTED_PROJECTS } from '../data/portfolioData';

test('parses valid case-study hashes for NOVA and NepalStay', () => {
  assert.equal(parseCaseStudySlug('#case-study/nova'), 'nova');
  assert.equal(parseCaseStudySlug('#/case-study/nepalstay'), 'nepalstay');
  assert.equal(buildCaseStudyHash('nova'), '#case-study/nova');
});

test('returns null for homepage anchor hashes or empty values', () => {
  assert.equal(parseCaseStudySlug('#services'), null);
  assert.equal(parseCaseStudySlug('#stack'), null);
  assert.equal(parseCaseStudySlug('#work'), null);
  assert.equal(parseCaseStudySlug(''), null);
});

test('resolves existing portfolio projects and verifies real screenshot counts', () => {
  const nova = findProjectBySlug('nova');
  const nepalStay = findProjectBySlug('nepalstay');
  assert.ok(nova);
  assert.equal(nova.caseStudySections.length, 14);
  assert.equal(nova.screenshotGallery.length, 7);

  assert.ok(nepalStay);
  assert.equal(nepalStay.caseStudySections.length, 13);
  assert.equal(nepalStay.screenshotGallery.length, 5);

  assert.equal(findProjectBySlug('unknown-project'), null);
});

test('all referenced profile and project image files exist under public/', () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const allAssets = [
    PROFILE_PHOTO,
    ...SELECTED_PROJECTS.flatMap((project) => [
      project.previewImage,
      ...project.screenshotGallery,
      ...project.caseStudySections.flatMap((section) => section.screenshots ?? []),
    ]),
  ];

  for (const asset of allAssets) {
    const filePath = path.join(publicDir, asset.src.replace(/^\//, ''));
    assert.ok(
      fs.existsSync(filePath),
      `Missing public image asset on disk: ${filePath}`
    );
    assert.ok(asset.width > 0 && asset.height > 0, `Missing dimensions on ${asset.id}`);
    assert.ok(asset.alt.trim().length > 10, `Descriptive alt text required on ${asset.id}`);
  }
});

test('formats clean document titles for homepage and case studies', () => {
  const homeTitle = getDocumentTitleForView(null);
  assert.ok(!homeTitle.toLowerCase().includes('woocommerce'));
  assert.ok(homeTitle.includes('WordPress, PHP & JavaScript Developer'));

  const nova = findProjectBySlug('nova');
  const novaTitle = getDocumentTitleForView(nova);
  assert.ok(novaTitle.includes('NOVA — Gadgets that fit your world. Case Study'));
});

test('NepalStay case study identifies as custom PHP/MySQL without WordPress labeling', () => {
  const nepalStay = findProjectBySlug('nepalstay');
  assert.ok(nepalStay);
  const caseStudyCopy = [
    nepalStay.caseStudyIntro,
    ...nepalStay.caseStudySections.flatMap((section) => section.paragraphs),
  ].join(' ');
  assert.match(caseStudyCopy, /OOP\/MVC PHP|custom PHP/i);
  assert.match(caseStudyCopy, /MySQL/i);
  assert.doesNotMatch(caseStudyCopy, /WordPress/i);
});
