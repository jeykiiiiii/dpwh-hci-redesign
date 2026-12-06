const regionNames = {
  NC: 'National Capital Region', CA: 'Cordillera Administrative Region', NW: 'Nationwide',
  '1': 'Region I', '2': 'Region II', '3': 'Region III', '4A': 'Region IV-A',
  '4B': 'MIMAROPA Region', '5': 'Region V', '6': 'Region VI', '7': 'Region VII',
  '8': 'Region VIII', '09': 'Region IX', '10': 'Region X', '11': 'Region XI', '13': 'Region XIII'
};
const statusNames = {Comp: 'Completed', Ong: 'Ongoing', Nys: 'Not yet started', T: 'Terminated'};
const filters = document.getElementById('project-filters');
const query = document.getElementById('project-query');
const region = document.getElementById('region');
const status = document.getElementById('status');
const sort = document.getElementById('project-sort');
const results = document.getElementById('project-results');
const count = document.getElementById('project-count');
const empty = document.getElementById('project-empty');
const more = document.getElementById('more-projects');
const pageSize = 8;
let shown = pageSize;

function addOptions(select, choices, key, labels) {
  for (const value of [...new Set(choices.map(item => item[key]))]) {
    select.add(new Option(labels[value] ?? value, value));
  }
}

function el(tag, label = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = label;
  node.className = className;
  return node;
}

function projectCard(record) {
  const row = el('li', '', 'project-card');
  const details = el('details');
  const heading = el('summary');
  const title = el('span', '', 'record-title');
  title.append(el('span', record.name, 'record-name'), el('small', record.id + ' · ' + (regionNames[record.region] ?? record.region)));
  const badge = el('span', statusNames[record.status] ?? 'Unspecified', 'record-status');
  badge.dataset.status = record.status;
  heading.append(title, badge);
  const fields = el('dl');
  for (const [label, value] of [
    ['Location', record.location],
    ['Implementing office', record.office],
    ['Program year', record.year],
    ['Recorded physical accomplishment', record.progress ? record.progress + '%' : '']
  ]) {
    const group = el('div');
    group.append(el('dt', label), el('dd', value || 'Unavailable in snapshot'));
    fields.append(group);
  }
  const contact = el('a', 'Ask about this project →', 'project-inquiry');
  contact.href = 'contact.html?' + new URLSearchParams({project: record.id});
  details.append(heading, fields, contact);
  row.append(details);
  return row;
}

function matches() {
  const terms = query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const filtered = projectRecords.filter(record => {
    const haystack = [record.id, record.name, record.location, record.office].join(' ').toLocaleLowerCase();
    return (!region.value || region.value === record.region) &&
      (!status.value || status.value === record.status) && terms.every(term => haystack.includes(term));
  });
  if (sort.value === 'newest') filtered.sort((a, b) => Number(b.year) - Number(a.year));
  if (sort.value === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
  return filtered;
}

function updateCount(total) {
  count.textContent = total ? `Showing ${Math.min(shown, total)} of ${total} snapshot records` : '0 snapshot records';
  empty.hidden = total !== 0;
  more.hidden = total <= shown;
}

function render() {
  shown = pageSize;
  const filtered = matches();
  results.replaceChildren(...filtered.slice(0, shown).map(projectCard));
  updateCount(filtered.length);
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    for (const [key, value] of [['q', query.value.trim()], ['region', region.value], ['status', status.value], ['sort', sort.value]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, '', url);
  }
}

function reset() {
  filters.reset();
  sort.value = '';
  render();
  query.focus();
}

addOptions(region, projectRecords, 'region', regionNames);
addOptions(status, projectRecords, 'status', statusNames);
const overview = document.getElementById('project-overview');
const totals = new Map();
for (const record of projectRecords) totals.set(record.status, (totals.get(record.status) ?? 0) + 1);
for (const [label, quantity] of [
  ['Snapshot records', projectRecords.length],
  ...Object.entries(statusNames).map(([code, label]) => [label, totals.get(code) ?? 0])
]) {
  const metric = el('div');
  metric.append(el('dt', label), el('dd', String(quantity)));
  overview.append(metric);
}
overview.hidden = false;
const initialFilters = new URLSearchParams(location.search);
query.value = initialFilters.get('q')?.slice(0, 120) ?? '';
for (const field of [region, status]) {
  const initialValue = initialFilters.get(field.id);
  if ([...field.options].some(option => option.value === initialValue)) field.value = initialValue;
}
const initialSort = initialFilters.get('sort');
if ([...sort.options].some(option => option.value === initialSort)) sort.value = initialSort;
query.addEventListener('input', render);
region.addEventListener('change', render);
status.addEventListener('change', render);
sort.addEventListener('change', render);
filters.addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('project-results-title').focus();
});
document.getElementById('reset-projects').addEventListener('click', reset);
document.getElementById('show-all-projects').addEventListener('click', reset);
more.addEventListener('click', () => {
  const filtered = matches();
  const newRows = filtered.slice(shown, shown + pageSize).map(projectCard);
  results.append(...newRows);
  shown += pageSize;
  updateCount(filtered.length);
  newRows[0]?.querySelector('summary').focus();
});
render();
