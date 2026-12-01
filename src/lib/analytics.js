'use client';
import { track } from '@vercel/analytics';

const assays = new Set(['hbv','hcv','hiv','dengue-chikungunya','influenza-a-b','cchf','dengue-serotyping','help-me-choose']);
const formats = new Set(['advise','48','96']);
const tabs = new Set(['infectious','janzy-kits','emergency-panels','myeloid','laboratory-services','advanced-services','collaboration']);
const inquiryTypes = new Set(['General','Bulk Order / Pricing','Distributorship','Datasheet Request','Technical Support','Laboratory Service Quote','Collaboration / Research']);
const steps = new Set(['kits','services','human','chronic','acute','start']);
const actions = new Set(['chip_click','link_click','unavailable']);
const allowedRoutes = new Set(['/services','/extraction-kits','/molecular-services','/molecular-services/primer-design','/molecular-services/cloning-constructs','/molecular-services/pcr-cleanup','/molecular-services/biobanking-storage','/assays/hbv','/assays/hcv','/assays/hiv','/assays/dengue-chikungunya','/request-sample','/sample-transport','/contact']);

export function recordEvent(name, values = {}) {
  let props;
  if (name === 'sds_opened' && assays.has(values.assay) && ['view','download'].includes(values.mode)) props = { assay: values.assay, mode: values.mode };
  else if (['sample_form_started','sample_form_submitted'].includes(name) && assays.has(values.assay) && formats.has(values.kit_format)) props = { assay: values.assay, kit_format: values.kit_format };
  else if (name === 'catalog_filtered' && tabs.has(values.tab) && typeof values.has_results === 'boolean') props = { tab: values.tab, has_results: values.has_results };
  else if (name === 'contact_submitted' && inquiryTypes.has(values.enquiry_type)) props = { enquiry_type: values.enquiry_type };
  else if (name === 'assistant_interaction' && actions.has(values.action)) {
    const route = typeof values.target_route === 'string' ? values.target_route.split(/[?#]/,1)[0] : '';
    if (route && !allowedRoutes.has(route) && !steps.has(route)) return;
    props = { action: values.action, target_route: route || 'none' };
  } else return;
  try { track(name, props); } catch {}
}
