import { useEffect, useRef, useCallback } from 'react';

interface BlogContentProps {
    content: string;
    className?: string;
}

const copyIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
const checkIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

function addCopyButtons(container: HTMLDivElement) {
    container.querySelectorAll('pre').forEach((pre) => {
        if (pre.querySelector('.hljs-copy-btn')) return;

        const code = pre.querySelector('code');
        if (!code) return;

        const btn = document.createElement('button');
        btn.className = 'hljs-copy-btn';
        btn.setAttribute('aria-label', 'Copy code');
        btn.innerHTML = copyIcon + 'Copy';

        btn.addEventListener('click', async () => {
            const text = code.textContent ?? '';
            try {
                await navigator.clipboard.writeText(text);
                btn.innerHTML = checkIcon + 'Copied!';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.innerHTML = copyIcon + 'Copy';
                    btn.classList.remove('copied');
                }, 2000);
            } catch {
                btn.textContent = 'Error';
            }
        });

        pre.appendChild(btn);
    });
}

export default function BlogContent({
    content,
    className = '',
}: BlogContentProps) {
    const contentRef = useRef<HTMLDivElement>(null);

    const highlight = useCallback(async () => {
        if (!contentRef.current) return;

        // Dynamic import keeps hljs out of Vite's SSR transform graph entirely
        const { default: hljs } = await import('highlight.js');

        contentRef.current.querySelectorAll('pre code').forEach((block) => {
            const pre = block.parentElement as HTMLPreElement;
            if (!pre || pre.dataset.highlighted) return;

            // Auto-detect language and highlight
            hljs.highlightElement(block as HTMLElement);
            pre.dataset.highlighted = 'true';

            // Read back the language class hljs stamped onto the element
            const langClass = Array.from(block.classList).find(c =>
                c.startsWith('language-')
            );
            const lang = langClass?.replace('language-', '') ?? '';
            if (lang && lang !== 'plaintext') {
                pre.setAttribute('data-lang', lang);
            }
        });

        addCopyButtons(contentRef.current);
    }, []);

    useEffect(() => {
        highlight();
    }, [content, highlight]);

    return (
        <div
            ref={contentRef}
            className={`prose prose-invert lg:prose-lg prose-headings:font-normal! prose-headings:text-custom-red prose-headings:italic max-w-full! ${className}`}
            dangerouslySetInnerHTML={{ __html: content }}
        />
    );
}
