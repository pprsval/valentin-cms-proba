import { publicAsset } from './site.mjs';

function rewriteUrl(node) {
  const url = publicAsset(node.url);
  if (url !== node.url) return { ...node, url };
}

export const markdownPlugins = [
  { name: 'cms-urls', image: rewriteUrl, link: rewriteUrl, definition: rewriteUrl },
  () => {
    const parents = [];
    return {
      name: 'body-heading-levels',
      before() { parents.length = 0; },
      heading(node) {
        while (parents.length && parents.at(-1) >= node.depth) parents.pop();
        const depth = Math.min(6, parents.length + 2);
        parents.push(node.depth);
        if (depth !== node.depth) return { ...node, depth };
      },
    };
  },
];
