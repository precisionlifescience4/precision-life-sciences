'use client';
import { recordEvent } from '@/lib/analytics';

const labels = {
  'HBV': 'hbv', 'HCV': 'hcv', 'HIV': 'hiv', 'CCHF': 'cchf',
  'Dengue / Chikungunya': 'dengue-chikungunya',
  'Influenza A/B': 'influenza-a-b', 'Dengue Serotyping': 'dengue-serotyping',
};

export default function SdsLink({ assay, href, mode, className, children }) {
  return <a href={href} target={mode === 'view' ? '_blank' : undefined} rel={mode === 'view' ? 'noreferrer' : undefined} download={mode === 'download' || undefined} className={className} onClick={() => recordEvent('sds_opened', { assay: labels[assay], mode })}>{children}</a>;
}
