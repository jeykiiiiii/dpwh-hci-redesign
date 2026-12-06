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
const validationMessages = {topic: 'Select the topic that best describes your inquiry.', subject: 'Enter a short subject.', message: 'Enter the details of your inquiry.'};
const message = document.getElementById('message');
const messageCount = document.getElementById('message-count');
inquiry.noValidate = true;

function validate(field) {
  const valid = Boolean(field.value.trim()) && field.validity.valid;
  const error = document.getElementById(field.id + '-error');
  if (valid) field.removeAttribute('aria-invalid');
  else field.setAttribute('aria-invalid', 'true');
  error.hidden = valid;
  error.textContent = valid ? '' : validationMessages[field.id];
  return valid;
}

const projectId = new URLSearchParams(location.search).get('project');
if (projectId && /^[a-z0-9-]{4,30}$/i.test(projectId)) {
  document.getElementById('topic').value = 'Request for information';
  document.getElementById('subject').value = 'Inquiry about project ' + projectId;
}

inquiry.addEventListener('input', event => {
  const field = event.target;
  if (field === message) messageCount.textContent = message.value.length.toLocaleString('en-PH') + ' / 1,500';
  if (field.hasAttribute('aria-invalid')) validate(field);
});

inquiry.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = draftFields.map(([, field]) => field).filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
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
