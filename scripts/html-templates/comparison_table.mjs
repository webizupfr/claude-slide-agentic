import { escapeHtml, escapeHtmlLight, kicker, callout } from './_shared.mjs';

export const css = `
.cmp {
  width: 100%;
  border-collapse: collapse;
  background: var(--surface-50);
  border-radius: var(--r-lg);
  overflow: hidden;
  font-size: 14px;
  border: 1px solid var(--border-subtle);
}
.cmp thead { background: var(--navy-900); color: var(--text-on-navy); }
.cmp th {
  text-align: left;
  padding: 14px 18px;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted-on-navy);
}
.cmp td {
  padding: 14px 18px;
  vertical-align: top;
  border-top: 1px solid var(--border-subtle);
  line-height: 1.5;
}
.cmp tbody tr:nth-child(even) { background: var(--surface-100); }
.cmp td:first-child {
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--navy-900);
}
`;

export function render(slide) {
  const headers = slide.headers || [];
  const rows = slide.rows || [];
  const colWidths = slide.col_widths || null;

  const colgroup = colWidths
    ? `<colgroup>${colWidths.map(w => `<col style="width:${w}%">`).join('')}</colgroup>`
    : '';

  const thead = `<thead><tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtmlLight(String(cell))}</td>`).join('')}</tr>`).join('')}</tbody>`;

  return `
<section class="slide" id="s${slide.n}">
  <div class="slide-inner">
    <header class="animate-item">
      ${kicker(slide.kicker)}
      <h2 class="h1" style="margin-top:20px; max-width:26ch;">${escapeHtml(slide.title)}</h2>
    </header>
    <div class="animate-item" style="margin-top:32px; overflow-x:auto;">
      <table class="cmp">${colgroup}${thead}${tbody}</table>
    </div>
    ${callout(slide.callout)}
  </div>
</section>`;
}
