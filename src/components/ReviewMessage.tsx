'use client';

import { useEffect, useId, useRef, useState } from 'react';

export default function ReviewMessage({ message }: { message: string }) {
  const id = useId();
  const quote = useRef<HTMLQuoteElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const node = quote.current;
    if (!node || expanded) return;

    // Measure the actual four-line preview again when the card changes width.
    const measure = () => setOverflows(node.scrollHeight > node.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [message, expanded]);

  function toggle() {
    const node = quote.current;
    if (expanded && node && node.getBoundingClientRect().top < 0) {
      node.scrollIntoView({ block: 'start' });
    }
    setExpanded(!expanded);
  }

  return (
    <div className="min-w-0 text-sm leading-relaxed text-slate-200">
      <blockquote
        id={id}
        ref={quote}
        className={`scroll-mt-28 whitespace-pre-line [overflow-wrap:anywhere] ${expanded ? '' : 'line-clamp-4'}`}
      >
        {message.trim()}
      </blockquote>
      {(expanded || overflows) && (
        <button
          type="button"
          aria-controls={id}
          aria-expanded={expanded}
          onClick={toggle}
          className="mt-1 min-h-9 rounded text-sm font-semibold text-blue-300 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-blue-400"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  );
}
