// VEZLIVO Business Website Starter - enquiry form to WhatsApp
// Set your business WhatsApp number in international format, digits only.
const WHATSAPP_NUMBER = '919999999999';

document.getElementById('enquiry-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const message = String(data.get('message') || '').trim();
  const status = document.getElementById('form-status');
  if (!name || !phone || !message) { status.textContent = 'Please complete all fields.'; return; }
  const text = 'Hello, I am ' + name + ' (' + phone + '). ' + message;
  const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
  status.textContent = 'Opening WhatsApp...';
  window.open(url, '_blank', 'noopener');
});
