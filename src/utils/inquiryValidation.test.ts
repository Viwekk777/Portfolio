import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoHref, validateInquiry } from './inquiryValidation';

test('validateInquiry catches missing or invalid fields', () => {
  const emptyResult = validateInquiry({
    name: '',
    email: '',
    companyOrUrl: '',
    service: '',
    brief: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.service);
  assert.ok(emptyResult.errors.brief);

  const badEmailResult = validateInquiry({
    name: 'Suman',
    email: 'not-an-email',
    companyOrUrl: '',
    service: 'WordPress Website Development',
    brief: 'Need a modern WordPress site for our local clinic.',
  });
  assert.equal(badEmailResult.valid, false);
  assert.ok(badEmailResult.errors.email);
  assert.equal(badEmailResult.errors.name, undefined);
});

test('validateInquiry accepts valid client inquiry data', () => {
  const validResult = validateInquiry({
    name: 'Kiran Thapa',
    email: 'kiran@example.com',
    companyOrUrl: 'himalayancrafts.com',
    service: 'WooCommerce Store Development',
    brief: 'Looking to launch a WooCommerce storefront with 40 products.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoHref encodes subject and project details cleanly', () => {
  const href = buildMailtoHref(
    {
      name: 'Kiran Thapa',
      email: 'kiran@example.com',
      companyOrUrl: 'himalayancrafts.com',
      service: 'WooCommerce Store Development',
      brief: 'Looking to launch a WooCommerce storefront.',
    },
    'lamsalviwek@gmail.com'
  );
  assert.ok(href.startsWith('mailto:lamsalviwek@gmail.com?subject='));
  assert.ok(href.includes('WooCommerce%20Store%20Development'));
  assert.ok(href.includes('himalayancrafts.com'));
});
