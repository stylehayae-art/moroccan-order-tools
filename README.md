# Moroccan Order Tools

A small TypeScript utility extracted from an order-management application. It provides local, rule-based parsing of Moroccan customer messages in Arabic and French, city matching, and phone formatting. No Firebase, API keys, customer records, or network service is required.

## Getting started

Requires Node.js and npm.

```sh
npm install
npm test
```

```js
const { parseCustomerMessage } = require('./dist');
console.log(parseCustomerMessage('Ville: الرباط\nProduit: Test\nPrix: 150 dh'));
```

## Limitations

Parsing is heuristic and can be inaccurate. Review extracted fields before creating orders. Phone formatting is not number validation. This is an initial release, not a full store or production order-management system. Do not submit real customer messages in public issues.

## License

The owner should select a license before public release. No open-source license is granted by this draft.
