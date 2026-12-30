// babel-plugin-kuse-src.cjs
const path = require('path');
module.exports = function ({ types: t }) {
  return {
    name: 'kuse-src',
    visitor: {
      JSXOpeningElement(nodePath, state) {
        if (process.env.KUSE_MODE === 'publish') return;
        const node = nodePath.node;
        if (!node.loc || !node.loc.start) return;
        if (node.name && node.name.type === 'JSXIdentifier' && node.name.name === 'Fragment') return;
        for (const a of node.attributes) {
          if (a.type === 'JSXAttribute' && a.name && a.name.name === 'data-kuse-src') return;
        }
        const filename = state.filename || (state.file && state.file.opts && state.file.opts.filename) || '';
        const root = state.cwd || process.cwd();
        const rel = filename ? path.relative(root, filename).replace(/\\/g, '/') : 'unknown';
        const loc = node.loc.start;
        node.attributes.push(
          t.jsxAttribute(
            t.jsxIdentifier('data-kuse-src'),
            t.stringLiteral(rel + ':' + loc.line + ':' + loc.column)
          )
        );
      },
    },
  };
};
