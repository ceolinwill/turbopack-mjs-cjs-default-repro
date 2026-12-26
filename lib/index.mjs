// The usual ESM wrapper around a CommonJS build. In an .mjs file, Node's default import is module.exports.
import lib from "./index.js";

export const { color } = lib;
