const { test } = require('node:test');
const assert = require('node:assert/strict');
const {formatMoroccanPhone, parseCustomerMessage, extractMoroccanOrderNLP} = require('../dist');
test('empty phone', () => assert.equal(formatMoroccanPhone('').standard, ''));
test('empty messages', () => {assert.equal(parseCustomerMessage('').confidenceScore, 0); assert.equal(extractMoroccanOrderNLP('').confidenceScore, 0);});
test('labelled order', () => {const r = parseCustomerMessage('Nom: Exemple Client\nVille: الرباط\nProduit: Test\nPrix: 150 dh'); assert.equal(r.customerName,'Exemple Client'); assert.equal(r.city,'الرباط'); assert.equal(r.orderPrice,150);});
test('NLP price', () => assert.equal(extractMoroccanOrderNLP('150 dh').orderPrice,150));
