const inquiry = document.getElementById('inquiry');
const review = document.getElementById('inquiry-review');
const values = document.getElementById('review-values');
const draftStep = document.getElementById('draft-step');
const reviewStep = document.getElementById('review-step');
const draftFields = [
  ['Topic', document.getElementById('topic')],
  ['Subject', document.getElementById('subject')],
  ['Message', document.getElementById('message')]
];

const projectId = new URLSearchParams(location.search).get('project');
if (projectId && /^[a-z0-9-]{4,30}$/i.test(projectId)) {
  document.getElementById('topic').value = 'Request for information';
  document.getElementById('subject').value = 'Inquiry about project ' + projectId;
}

inquiry.addEventListener('input', event => {
  event.target.setCustomValidity('');
});

inquiry.addEventListener('submit', event => {
  event.preventDefault();
  for (const [label, field] of draftFields) {
    if (!field.value.trim()) {
      field.setCustomValidity('Enter a ' + label.toLowerCase() + '.');
      field.reportValidity();
      return;
    }
  }
  const entries = draftFields.map(([label, field]) => {
    const group = document.createElement('div');
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.textContent = field.value.trim();
    group.append(term, value);
    return group;
  });
  values.replaceChildren(...entries);
  inquiry.hidden = true;
  review.hidden = false;
  draftStep.removeAttribute('aria-current');
  reviewStep.setAttribute('aria-current', 'step');
  document.getElementById('review-title').focus();
});

document.getElementById('edit-draft').addEventListener('click', () => {
  review.hidden = true;
  inquiry.hidden = false;
  reviewStep.removeAttribute('aria-current');
  draftStep.setAttribute('aria-current', 'step');
  draftFields[0][1].focus();
});
