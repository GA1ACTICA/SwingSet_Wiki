import type { Plugin } from 'svelte-exmarkdown';
import type { Element, Root, Text } from 'hast';

function rehypeSvelteExpressions() {
    return (tree: Root) => {
        function walk(node: any) {
            // Don't highlight expressions inside code blocks.
            if (
                node.type === 'element' &&
                ['code', 'pre'].includes(node.tagName)
            ) {
                return;
            }

            if (!node.children) return;

            const children: any[] = [];

            for (const child of node.children) {
                if (child.type === 'text') {
                    const parts = child.value.split(/(\{[^{}\n]+\})/g);

                    for (const part of parts) {
                        if (!part) continue;

                        if (/^\{[^{}\n]+\}$/.test(part)) {
                            children.push({
                                type: 'element',
                                tagName: 'span',
                                properties: {
                                    className: ['svelte-expression-highlight']
                                },
                                children: [
                                    {
                                        type: 'text',
                                        value: part.slice(1, -1)
                                    }
                                ]
                            });
                        } else {
                            children.push({
                                type: 'text',
                                value: part
                            });
                        }
                    }
                } else {
                    walk(child);
                    children.push(child);
                }
            }

            node.children = children;
        }

        walk(tree);
    };
}

export const svelteExpressionsPlugin: Plugin = {
    rehypePlugin: [rehypeSvelteExpressions]
};