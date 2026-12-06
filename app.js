const categories = ['Government & justice', 'Tax, business & finance', 'People & public services', 'Science & environment', 'Transport & tourism'];
const byId = new Map(agencies.map(agency => [agency.id, agency]));
const collator = new Intl.Collator('en');
const sorted = [...agencies].sort((a,b) => collator.compare(a.name,b.name));
const get = id => document.getElementById(id);
const search = get('search');
const categoryList = get('categories');
const categorySelect = get('category-select');
const results = get('results');
let category = null;
let previousFilters;
const tokens = value => value.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function button(label, action, variant = '') {
  const node = element('button', label, variant);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

const categoryButtons = [null, ...categories.keys()].map(id => {
  const name = id === null ? 'All agencies' : categories[id];
  const count = agencies.filter(a => id === null || a.category === id).length;
  const node = button(name, () => selectCategory(id));
  node.append(element('small', String(count)));
  categoryList.append(node);
  const option = element('option', name + ' (' + count + ')');
  option.value = id ?? '';
  categorySelect.append(option);
  return [id, node];
});

function selectCategory(id) {
  previousFilters = undefined;
  category = id;
  render();
}

categorySelect.addEventListener('change', () => selectCategory(categorySelect.value === '' ? null : Number(categorySelect.value)));

function render() {
  const terms = tokens(search.value);
  const matches = sorted.filter(agency => {
    const searchable = tokens(agency.name + ' ' + agency.aliases).join(' ');
    return (category === null || category === agency.category) && terms.every(term => searchable.includes(term));
  });
  for (const [id, node] of categoryButtons) node.setAttribute('aria-pressed', id === category);
  categorySelect.value = category ?? '';
  get('clear').hidden = search.value === '';
  get('empty').hidden = matches.length !== 0;
  get('applied').hidden = !previousFilters;
  get('widen').hidden = category === null || terms.length === 0;
  get('empty-help').textContent = get('widen').hidden
    ? 'Try a shorter agency name or acronym.'
    : 'Search every category with the same words, or reset the search and category.';
  get('count').textContent = matches.length + (matches.length === 1 ? ' result' : ' results') +
    (category === null ? '' : ' · ' + categories[category]);
  results.replaceChildren(...matches.map(agency => {
    const link = element('a', '', 'result');
    link.href = agency.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', agency.name + ' (opens in a new tab)');
    const text = element('span');
    text.append(element('small', categories[agency.category], 'result-category'),
      element('strong', agency.name), element('small', new URL(agency.url).hostname.replace(/^www\./, ''), 'result-host'));
    const arrow = element('span', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(text, arrow);
    const item = element('li');
    item.append(link);
    return item;
  }));
}

search.addEventListener('input', () => { previousFilters = undefined; render(); });
get('directory-search').addEventListener('submit', event => {
  event.preventDefault();
  get('directory-title').focus();
});
get('clear').addEventListener('click', () => { previousFilters = undefined; search.value = ''; render(); search.focus(); });
get('reset').addEventListener('click', () => { previousFilters = undefined; search.value = ''; category = null; render(); search.focus(); });
get('widen').addEventListener('click', () => {
  previousFilters = undefined;
  category = null;
  render();
  get('directory-title').focus();
});
render();

// Small supervised text model trained on labeled example queries.
// The retrieval threshold uses overlap and class separation, not a calibrated probability.
const training = {
  10: ['school enrollment public elementary', 'education curriculum school requirements', 'enroll child public high school'],
  14: ['file my income tax', 'get a taxpayer identification number tin', 'submit annual tax return', 'register and pay income taxes'],
  15: ['import goods customs duties', 'clear an overseas shipment customs', 'duties on imported products'],
  16: ['renew passport appointment', 'apply for filipino passport', 'passport renewal overseas consular'],
  18: ['health vaccination guidance', 'public health vaccine advisory', 'health advice about disease prevention'],
  20: ['report unpaid wages labor complaint', 'workplace labor standards complaint', 'employer will not pay my salary'],
  23: ['social welfare financial assistance', 'ask for crisis aid ayuda', 'emergency cash assistance social welfare'],
  25: ['register business name', 'apply for sole proprietor business registration', 'register a shop trade name'],
  28: ['check weather forecast rain', 'see typhoon storm warning', 'weather forecast for heavy rain', 'may bagyo ba bukas'],
  31: ['check private sector social security contribution', 'sss benefits contributions', 'claim maternity benefit sss'],
  33: ['request birth certificate', 'get marriage certificate civil registry', 'obtain copy birth record psa', 'population census statistics'],
  35: ['check earthquake bulletin', 'see volcano eruption advisory', 'volcanic activity earthquake monitoring'],
  36: ['government employee pension', 'gsis retirement benefits', 'government service insurance pension'],
  37: ['find government bidding opportunities', 'look up procurement bid notices', 'register supplier for public tenders', 'search government contracts bid']
};
const ignored = new Set('a an and are ba can for get how i is look me my need of on the to up want what where with'.split(' '));
const vocabulary = new Set(Object.values(training).flat().flatMap(tokens).filter(word => !ignored.has(word)));
const profiles = Object.entries(training).map(([id, examples]) => {
  const words = examples.flatMap(tokens).filter(word => vocabulary.has(word));
  const frequencies = new Map();
  for (const word of words) frequencies.set(word, (frequencies.get(word) ?? 0) + 1);
  return {agency: byId.get(Number(id)), frequencies, size: words.length};
});

function predict(value) {
  const distinct = [...new Set(tokens(value).filter(word => !ignored.has(word)))];
  const known = distinct.filter(word => vocabulary.has(word));
  const ranking = profiles.map(profile => {
    const denominator = profile.size + vocabulary.size;
    const score = known.reduce((sum, word) => sum + Math.log(((profile.frequencies.get(word) ?? 0) + 1) / denominator), 0);
    return {agency: profile.agency, score, evidence: known.filter(word => profile.frequencies.has(word))};
  }).sort((a,b) => b.score - a.score);
  const [first, second] = ranking;
  const supported = first.evidence.length >= 2 && first.evidence.length >= distinct.length * .45 && first.score - second.score >= .6;
  return {...first, supported};
}

const assist = get('assist');
const intent = get('intent');
const aiStatus = get('ai-status');
const suggestion = get('suggestion');
let generation = 0;

function dismiss() {
  generation++;
  suggestion.replaceChildren();
  delete aiStatus.dataset.state;
  aiStatus.textContent = '';
  get('suggest').disabled = false;
}

function showAgency(agency) {
  previousFilters ??= {category, query: search.value};
  search.value = agency.name;
  category = null;
  get('applied-label').textContent = 'AI filter applied: ' + agency.name;
  dismiss();
  render();
  get('directory-title').focus();
}

get('undo').addEventListener('click', () => {
  if (!previousFilters) return;
  ({category} = previousFilters);
  search.value = previousFilters.query;
  previousFilters = undefined;
  render();
  search.focus();
});

function showFallback(message) {
  aiStatus.dataset.state = 'fallback';
  aiStatus.textContent = message;
  const actions = element('div', '', 'actions');
  actions.append(button('Use directory search', () => search.focus()),
    button('Edit request', () => intent.focus()),
    button('Dismiss', () => { dismiss(); intent.focus(); }, 'quiet'));
  suggestion.replaceChildren(actions);
}

async function suggest(simulateFailure = false) {
  dismiss();
  const request = intent.value.trim();
  if (!request) {
    showFallback('Describe your task or use directory search.');
    return;
  }
  const current = generation;
  const submit = get('suggest');
  submit.disabled = true;
  aiStatus.dataset.state = 'loading';
  aiStatus.textContent = 'Finding a possible match…';
  suggestion.replaceChildren(button('Cancel suggestion', () => { dismiss(); intent.focus(); }));
  try {
    await new Promise(resolve => setTimeout(resolve, 350));
    if (current !== generation) return;
    if (simulateFailure) {
      showFallback('Simulated outage. The agency finder is unavailable. Use directory search to continue.');
      return;
    }
    const match = predict(request);
    if (!match.supported) {
      showFallback('Low confidence. Try adding a specific service or use directory search.');
      return;
    }
    aiStatus.textContent = 'AI suggestion ready.';
    aiStatus.dataset.state = 'ready';
    const card = element('div', '', 'suggestion');
    card.append(element('p', 'AI suggestion · Strong text match', 'suggestion-label'),
      element('h3', match.agency.name),
      element('p', 'Matched terms: ' + match.evidence.join(', ') + '. Check the agency before opening its website.'));
    const actions = element('div', '', 'actions');
    actions.append(button('Show in directory', () => showAgency(match.agency), 'primary'),
      button('Edit request', () => intent.focus()), button('Dismiss', () => { dismiss(); intent.focus(); }, 'quiet'));
    card.append(actions);
    suggestion.replaceChildren(card);
  } catch {
    if (current === generation) showFallback('The agency finder is unavailable. Use directory search to continue.');
  } finally {
    if (current === generation) submit.disabled = false;
  }
}

get('ai-form').addEventListener('submit', event => { event.preventDefault(); suggest(); });
intent.addEventListener('input', dismiss);
assist.addEventListener('toggle', () => { if (!assist.open && get('suggest').disabled) dismiss(); });

for (const [label, query] of [
  ['Weather forecast', 'I want to check tomorrow’s weather forecast'],
  ['Income tax', 'I need to file my income tax'],
  ['Public bidding', 'Find government procurement bid notices']
]) {
  get('examples').append(button(label, () => {
    intent.value = query;
    dismiss();
    intent.focus();
  }));
}

if (new URLSearchParams(location.search).get('demo') === '1') {
  get('ai-form').append(button('Simulate finder outage', () => suggest(true)));
}
