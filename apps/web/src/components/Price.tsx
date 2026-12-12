'use client';
import type { Provenance } from '@dhaulagiri/core';
import { useCurrency } from './Providers';

/** A price in the visitor's chosen currency. Sample prices carry a visible label. */
export function Price({ npr, status = 'confirmed', className = 'price' }: { npr: number; status?: Provenance; className?: string }) {
  const { money } = useCurrency();
  return (
    <span className={className}>
      {money(npr)}
      {status === 'sample' && <span className="tag" title="Not yet confirmed by the hotel">Sample price</span>}
    </span>
  );
}
