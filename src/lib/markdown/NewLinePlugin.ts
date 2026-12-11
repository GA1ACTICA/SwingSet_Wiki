import type { Plugin } from 'svelte-exmarkdown';
import type { Root } from 'hast';

function customEscapePlugin() {
    return function transformer(tree: Root) {
        function transform(node: any) {
            if (!node.children) return;

            const result = [];

            for (const child of node.children) {
                if (child.type !== 'text') {
                    transform(child);
                    result.push(child);
                    continue;
                }

                const parts = child.value.split(/(\\n|\\tab)/g);

                for (const part of parts) {
                    if (part === '\\n') {
                        result.push({
                            type: 'element',
                            tagName: 'br',
                            properties: {},
                            children: []
                        });
                    } else if (part === '\\tab') {
                        result.push({
                            type: 'text',
                            value: '    '
                        });
                    } else if (part) {
                        result.push({
                            ...child,
                            value: part
                        });
                    }
                }
            }

            node.children = result;
        }

        transform(tree);
    };
}

export const svelteCustomEscapePlugin: Plugin = {
    rehypePlugin: [customEscapePlugin]
};