(() => {
  const faq = [
    { question: 'How do I report a pothole?', keywords: 'road damage complaint hazard lubak sira kalsada drainage concern', text: 'Open Contact Us and choose Roads. Describe the location, what happened, and when. Review your draft, then use the official DPWH form to send it.', links: [['Prepare a road inquiry', 'contact.html']] },
    { question: 'How do I find an infrastructure project?', keywords: 'browse project list search id filter sort snapshot records archive lookup', text: 'On Projects, search by project ID, name, location, or office. You can filter by region and reported status, then open a record for more details. The records are archived.', links: [['Search projects', 'projects.html']] },
    { question: 'Where can I check the weather forecast?', keywords: 'PAGASA rain flooding forecast typhoon storm panahon ulan bagyo', text: 'PAGASA is the agency listed for weather forecasts. Use its website for forecasts and advisories.', agency: 'PAGASA' },
    { question: 'How can I contact a regional office?', keywords: 'district engineering directory regional office how contact number phone hotline email tanggapan', text: 'Use the official DPWH regional office directory to find office details, or prepare a general inquiry on Contact Us.', links: [['Regional office directory', 'https://www.dpwh.gov.ph/dpwh/directory/index'], ['Contact options', 'contact.html']] },
    { question: 'Where can I find government bidding notices?', keywords: 'PhilGEPS procurement bid bids tenders supplier contract bidding opportunities', text: 'PhilGEPS is listed in Government Links for public procurement notices and bidding opportunities.', agency: 'PhilGEPS' },
    { question: 'How do I track a DPWH document?', keywords: 'document tracking system DOTS reference paperwork track document', text: 'Open the official Document Tracking System to look up a DPWH document.', links: [['Document Tracking System', 'https://apps.dpwh.gov.ph/dots/']] },
    { question: 'How do I ask about a specific project?', keywords: 'ask project inquiry draft reference id contact implementing issue concern', text: 'Open a project record and choose Ask about this project. Contact Us carries over the project ID. Review the draft before opening the official form.', links: [['Find a project record', 'projects.html']] },
    { question: 'Where are DPWH requirements and procedures?', keywords: 'citizens charter requirements process services procedures forms building permit', text: 'Use the official Citizen’s Charter for DPWH service requirements and procedures.', links: [['Citizen’s Charter', 'https://www.dpwh.gov.ph/dpwh/citizens/charter']] },
    { question: 'Where can I find DPWH announcements?', keywords: 'advisories notices announcements transparency disclosures report GIS maps inventory', text: 'The homepage links to official announcements, transparency information, and GIS resources.', links: [['Announcements', 'https://www.dpwh.gov.ph/dpwh/announcements'], ['Transparency', 'https://www.dpwh.gov.ph/dpwh/transparency'], ['GIS Web Apps', 'https://www.dpwh.gov.ph/dpwh/gis/rbi']] }
  ];

  const regionAliases = {'bicol':'5', 'central luzon':'3', 'metro manila':'NC', 'ncr':'NC', 'car':'CA', 'central visayas':'7', 'northern mindanao':'10', 'calabarzon':'4A'};
  for (const [code, name] of Object.entries(regionNames)) {
    regionAliases[name.toLowerCase()] = code;
    if (/^\d/.test(code)) regionAliases['region ' + code.replace(/^0/, '').toLowerCase()] = code;
  }

  const ignored = new Set('a an and are can could did do does for from get give how i in is it me my na ng of on please project projects record records sa show tell the to was were what when where which who will with you'.split(' '));
  const generic = new Set(['bridge', 'bridges', 'road', 'roads', 'region', 'office', 'listed', 'current', 'latest', 'status', 'location', 'progress', 'agency', 'agencies']);

  function normalize(value) {
    return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  function tokenize(value) {
    return [...new Set(normalize(value).split(' ').filter(word => word && !ignored.has(word)))];
  }

  const corpus = [
    ...faq.map(item => ({kind:'faq', item, title:item.question, search:item.keywords})),
    ...projectRecords.map(item => ({kind:'project', item, title:item.id + ' ' + item.name,
      search:[item.location, item.office, item.year, regionNames[item.region], statusNames[item.status]].join(' ')})),
    ...agencies.map(item => ({kind:'agency', item, title:item.name, search:item.aliases}))
  ].map(doc => ({...doc, titleWords:new Set(tokenize(doc.title)), words:new Set(tokenize(doc.title + ' ' + doc.search))}));

  const frequency = new Map();
  for (const doc of corpus) for (const word of doc.words) frequency.set(word, (frequency.get(word) ?? 0) + 1);
  function rank(terms, scope = corpus) {
    return scope.map(doc => {
      const matches = terms.filter(term => doc.words.has(term));
      const score = matches.reduce((total, term) => total +
        Math.log(1 + corpus.length / frequency.get(term)) * (doc.titleWords.has(term) ? 1.35 : 1), 0);
      return {doc, matches, score};
    }).filter(hit => hit.matches.length).sort((a,b) => b.score - a.score);
  }

  const links = {projects:['Browse project records','projects.html'], agencies:['Browse government agencies','government-links.html'], contact:['Contact options','contact.html']};
  const projectLink = record => ['Project record ' + record.id, 'projects.html?' + new URLSearchParams({q:record.id})];
  const agencyLink = agency => [agency.name, agency.url];
  const projectIndex = new Map(projectRecords.map(record => [normalize(record.id),record]));
  const statusAliases = Object.entries(statusNames).sort((a,b) => b[1].length - a[1].length);
  const regionsByLength = Object.entries(regionAliases).sort((a,b) => b[0].length - a[0].length);

  function includesPhrase(input, phrase) {
    return (' ' + input + ' ').includes(' ' + phrase + ' ');
  }
  function projectAnswer(record, field) {
    const name = record.name;
    const status = statusNames[record.status] ?? 'Unavailable';
    const region = regionNames[record.region] ?? record.region;
    const details = {
      office: () => 'Implementing office: ' + (record.office || 'Unavailable in the snapshot') + '.',
      location: () => 'Location: ' + (record.location || region || 'Unavailable in the snapshot') + '.',
      progress: () => record.progress ? 'Recorded physical accomplishment: ' + record.progress + '%.' : 'The snapshot has no recorded accomplishment percentage.',
      status: () => 'Reported status: ' + status + '.',
      year: () => 'Program year: ' + (record.year || 'Unavailable in the snapshot') + '.'
    };
    const summary = details[field]?.() ?? [
      region, 'Reported status: ' + status, record.office && 'Office: ' + record.office, record.year && 'Program year: ' + record.year
    ].filter(Boolean).join(' · ') + '.';
    return {text:name + '\n\n' + summary + '\n\nSource: archived project snapshot.', links:[projectLink(record), ['Ask about this project','contact.html?' + new URLSearchParams({project:record.id})]], record};
  }
  function fieldFor(input) {
    if (/\b(office|implements|implementing|handles)\b/.test(input)) return 'office';
    if (/\b(location|located|where)\b/.test(input)) return 'location';
    if (/\b(progress|accomplishment|percent)\b/.test(input)) return 'progress';
    if (/\b(status|completed|ongoing|finished)\b/.test(input)) return 'status';
    if (/\b(year)\b/.test(input)) return 'year';
  }
  function faqAnswer(item) {
    const destinations = item.agency ? agencies.filter(a => a.name.toLowerCase().includes(item.agency.toLowerCase())).map(agencyLink) : item.links;
    return {text:item.text, links:destinations?.length ? destinations : [links.agencies]};
  }
  function projectList(records, label, filters, filterMatches = false) {
    const shown = records.slice(0,3);
    const text = (filterMatches ? records.length + ' archived ' + (records.length === 1 ? 'record matches ' : 'records match ') + label + '.\n\n' : 'These archived records may match ' + label + '. Choose a project ID to narrow the question.\n\n') +
      shown.map(record => record.id + ' — ' + record.name + ' (' + (statusNames[record.status] ?? 'status unavailable') + ')').join('\n');
    const destinations = shown.map(projectLink);
    if (filters) destinations.push(['Browse matching projects','projects.html?' + new URLSearchParams(filters)]);
    return {text,links:destinations};
  }
  function answer(input, previous) {
    const clean = normalize(input);
    const terms = tokenize(input);
    if (/^(hi|hello|hey|kumusta|kamusta|good morning|good afternoon)[.! ]*$/i.test(clean)) {
      return {text:'Hello! Ask about a project, an agency, or how to contact DPWH. You can also choose a frequently asked question.'};
    }
    const exact = terms.map(term => projectIndex.get(term)).find(Boolean);
    const field = fieldFor(clean);
    if (exact) return projectAnswer(exact, field);
    if (previous && field && (/\b(it|this project|that project|its)\b/.test(clean) || terms.every(term => generic.has(term) || ['implementing','year','handles','accomplishment','located','finished','completed','ongoing'].includes(term)))) {
      return projectAnswer(previous, field);
    }
    const faqMatch = faq.find(item => normalize(item.question) === clean);
    if (faqMatch) return faqAnswer(faqMatch);
    if (/\b(current|today|latest|real time|live)\b/.test(clean) && /\b(weather|forecast|storm|typhoon)\b/.test(clean)) return faqAnswer(faq[2]);

    const regionMatch = regionsByLength.find(([name]) => includesPhrase(clean,name));
    const statusMatch = statusAliases.find(([,name]) => includesPhrase(clean,name.toLowerCase()));
    const regionalIntent = regionMatch && (/\b(bridge|bridges|road|roads|project|projects|record|records|completed|ongoing|terminated|started)\b/.test(clean) ||
      clean === regionMatch[0]);
    if (regionalIntent) {
      const filters = {region:regionMatch[1]};
      if (statusMatch) filters.status = statusMatch[0];
      const termsToRemove = new Set([...tokenize(regionMatch[0]), ...tokenize(statusMatch?.[1] ?? '')]);
      const qualifiers = terms.filter(term => !termsToRemove.has(term) && !['many','list','all','browse','find','count'].includes(term));
      const matches = projectRecords.filter(r => r.region === filters.region && (!filters.status || r.status === filters.status) &&
        qualifiers.every(term => normalize(r.name + ' ' + r.location + ' ' + r.office).split(' ').includes(term)));
      const label = [regionNames[filters.region],statusMatch?.[1]?.toLowerCase()].filter(Boolean).join(', ');
      if (/\b(how many|count|total)\b/.test(clean)) {
        return {text:matches.length + ' archived ' + (matches.length === 1 ? 'record matches ' : 'records match ') + label + (qualifiers.length ? ' and “' + qualifiers.join(' ') + '”' : '') + '.', links:[['Browse this region','projects.html?' + new URLSearchParams(filters)]]};
      }
      if (qualifiers.length) filters.q = qualifiers.join(' ');
      if (matches.length === 1) return projectAnswer(matches[0],field);
      if (matches.length > 1) return projectList(matches,label,filters,true);
      return {text:'No archived projects matched those terms in ' + label + '. Try fewer words or browse the region.',links:[['Browse this region','projects.html?' + new URLSearchParams({region:filters.region})]]};
    }

    const acronym = agencies.find(item => {
      const bracket = item.name.match(/\(([A-Z0-9-]{2,})\)\s*$/i)?.[1];
      return clean === normalize(item.name) || (bracket && includesPhrase(clean,normalize(bracket)));
    });
    if (acronym) return {text:acronym.name + ' is listed in the government directory. Use the listed destination to check its services.',links:[agencyLink(acronym),links.agencies]};

    if (clean === 'projects' || /\b(how many|count|total)\b.*\b(projects|project records)\b/.test(clean)) {
      if (statusMatch) {
        const count = projectRecords.filter(record => record.status === statusMatch[0]).length;
        return {text:'The archived snapshot has ' + count + ' projects marked ' + statusMatch[1].toLowerCase() + '.', links:[['Browse projects with this status','projects.html?' + new URLSearchParams({status:statusMatch[0]})]]};
      }
      return {text:'The archived prototype contains ' + projectRecords.length + ' project records.',links:[links.projects]};
    }
    if (/\b(how many|count|total)\b.*\b(agencies|government links)\b/.test(clean)) {
      return {text:'The government directory contains ' + agencies.length + ' entries.',links:[links.agencies]};
    }

    const lookup = terms.filter(term => !['find','search','looking','need','want','listed','current','latest'].includes(term));
    const ranking = rank(lookup);
    const best = ranking[0];
    const strong = best && (best.matches.length >= 2 && best.matches.length >= Math.ceil(lookup.length * .45) ||
      best.matches.length === 1 && lookup.length <= 3 && !generic.has(best.matches[0]) && best.score >= 2.4);
    if (strong) {
      if (best.doc.kind === 'faq') return faqAnswer(best.doc.item);
      if (best.doc.kind === 'agency') return {text:best.doc.item.name + ' is listed in the government directory.',links:[agencyLink(best.doc.item),links.agencies]};
      const close = ranking.filter(hit => hit.doc.kind === 'project' && hit.score >= best.score * .9).map(hit => hit.doc.item);
      if (close.length > 1) return projectList(close,'your question');
      return projectAnswer(best.doc.item,field);
    }
    return {text:'I couldn’t find a reliable match in the local records. Try a project ID, location, agency acronym, or a question about contacting DPWH. Use official sources for current information.',links:[links.projects,links.agencies,links.contact]};
  }

  const dialog = document.getElementById('dpwh-assistant');
  const openers = document.querySelectorAll('[data-open-assistant]');
  const close = document.getElementById('assistant-close');
  const faqPanel = document.getElementById('assistant-faq-panel');
  const form = document.getElementById('assistant-form');
  const input = document.getElementById('assistant-question');
  const log = document.getElementById('assistant-log');
  const reset = document.getElementById('assistant-reset');
  const faqList = document.getElementById('assistant-faq');
  let previousProject;
  let opener;
  const greeting = 'Ask about a project, a government agency, or how to contact DPWH. You can also choose a FAQ.';
  function node(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function append(who, text, links = []) {
    const entry = node('article','','assistant-message ' + (who === 'You' ? 'assistant-message-user' : 'assistant-message-reply'));
    entry.append(node('h4',who),node('p',text));
    if (links.length) {
      const list = node('ul','','assistant-sources');
      for (const [name, href] of links) {
        const item = node('li','');
        const link = node('a',name);
        link.href = href;
        if (/^https?:/i.test(href)) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent += ' ↗';
          link.setAttribute('aria-label', name + ' (opens in a new tab)');
        }
        item.append(link);
        list.append(item);
      }
      entry.append(list);
    }
    log.append(entry);
    log.scrollTop = log.scrollHeight;
  }
  function send(question) {
    const value = question.trim();
    if (!value) return;
    append('You',value);
    const result = answer(value,previousProject);
    previousProject = result.record;
    append('DPWH assistant',result.text,result.links);
    reset.disabled = false;
    input.value = '';
  }

  for (const item of faq) {
    const button = node('button',item.question,'assistant-faq-button');
    button.type = 'button';
    button.addEventListener('click',() => {
      send(item.question);
      if (matchMedia('(max-width: 700px)').matches) faqPanel.open = false;
      log.focus({preventScroll:true});
      log.scrollTop = log.scrollHeight;
    });
    faqList.append(button);
  }
  form.addEventListener('submit', event => { event.preventDefault(); send(input.value); input.focus(); });
  reset.addEventListener('click', () => {
    previousProject = undefined;
    log.replaceChildren();
    append('DPWH assistant',greeting);
    reset.disabled = true;
    input.value = '';
    input.focus();
  });
  append('DPWH assistant',greeting);
  for (const button of openers) {
    button.hidden = false;
    button.addEventListener('click', () => {
      opener = button;
      faqPanel.open = !matchMedia('(max-width: 700px)').matches;
      dialog.showModal();
      log.scrollTop = log.scrollHeight;
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
})();
