import { deploymentBase, website } from './site.mjs';

const uploads = /^(?:\.\.\/|\.\/)*\/?uploads\//;
const repository = process.env.GITHUB_REPOSITORY?.split('/');
const legacy = repository && new URL(`https://${repository[0]}.github.io/${repository[1]}/`);

function rewriteUrl(node) {
  if (uploads.test(node.url)) {
    return { ...node, url: node.url.replace(uploads, `${deploymentBase}/uploads/`) };
  }
  for (const root of [website, legacy]) {
    if (root && node.url.startsWith(root.href)) {
      return { ...node, url: `${deploymentBase}/${node.url.slice(root.href.length)}` };
    }
  }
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
