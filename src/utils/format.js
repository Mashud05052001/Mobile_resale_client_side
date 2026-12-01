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

// Listing date and time. New listings store an ISO date; older ones a string like
// "Dec 1, 2026, 9:05:03 AM" (fixed-position slicing broke on days 1–9).
export const listedAt = phone => {
    const raw = phone?.createdAt || phone?.uploadDate;
    if (!raw) return { date: '—', time: '' };
    const parts = String(raw).split(', ');
    const d = /^\d{4}-\d{2}-\d{2}T/.test(String(raw)) ? new Date(raw) : null;
    if (d && !isNaN(d)) {
        return {
            date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            time: d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        };
    }
    return { date: parts.slice(0, 2).join(', '), time: parts.slice(2).join(', ') };
};
