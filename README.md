# Turbopack: default import of a CommonJS module from an .mjs file isn't module.exports

In an `.mjs` file, Node.js gives `import lib from "./index.js"` the whole `module.exports`, even when the CommonJS file sets `__esModule`. Webpack does the same. Turbopack gives `exports.default` instead, so an ESM wrapper that reads named values off the default import gets `undefined`, with no build error.

## Reproduction

```sh
npm install
npm run repro
```

Output (Next.js's own lines left out):

```
node: red
webpack: red
turbopack: undefined
```

## Expected

`turbopack: red`, as in Node.js and webpack.

## Actual

`lib/index.mjs` runs `export const { color } = lib`. Turbopack compiles it to read `color` from `exports.default` (the `Main` class) and not from `module.exports`.

## Environment

- next 16.6.0-canary.36
- Node.js v24.22.0, macOS

Reported in https://github.com/vercel/next.js/issues/103907
