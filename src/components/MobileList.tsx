'use client';

import { Children, useId, useRef, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

type Props = {
  children: ReactNode;
  label: string;
  className: string;
  as?: 'div' | 'ul' | 'ol';
  count?: number;
};

export default function MobileList({ children, label, className, as: List = 'div', count }: Props) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const long = (count ?? Children.count(children)) > 3;

  return (
    <>
      <List
        id={id}
        className={`${className} ${long && !expanded ? 'max-sm:[&>:nth-child(n+4)]:hidden' : ''}`}
      >
        {children}
      </List>
      {long && (
        <button
          ref={toggle}
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => {
            setExpanded(!expanded);
            if (expanded) {
              requestAnimationFrame(() => toggle.current?.scrollIntoView({ block: 'center' }));
            }
          }}
          className="mx-auto mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-blue-400/40 bg-primary/10 px-5 text-sm font-semibold text-blue-300 sm:hidden"
        >
          {expanded ? 'Show less' : 'See more ' + label}
          <ChevronDown size={16} className={expanded ? 'rotate-180' : ''} />
        </button>
      )}
    </>
  );
}
