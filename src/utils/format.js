// Formats a price in Bangladeshi taka, e.g. 125000 -> "৳1,25,000"
export const taka = value => {
    const n = Number(value);
    if (!Number.isFinite(n)) return '৳—';
    return `৳${n.toLocaleString('en-IN')}`;
};

// Percentage saved compared with the original purchase price
export const savingPercent = (purchased, selling) => {
    const p = Number(purchased), s = Number(selling);
    if (!p || !s || s >= p) return 0;
    return Math.round(((p - s) / p) * 100);
};

// Chip colours for each condition label (chips sit on light surfaces)
export const conditionTone = condition => ({
    'Almost New': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    'Used - Like New': 'bg-sky-50 text-sky-700 ring-sky-200',
    'Used - No Other Problems': 'bg-violet-50 text-violet-700 ring-violet-200',
    'Used - With Some Problems': 'bg-amber-50 text-amber-700 ring-amber-200',
}[condition] || 'bg-slate-50 text-slate-700 ring-slate-200');

export const shortCondition = condition => (condition || '').replace('Used - ', '');
