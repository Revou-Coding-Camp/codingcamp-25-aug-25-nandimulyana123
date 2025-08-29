// script.js - single JS file for the whole project

// 1) Welcome greeting - use JavaScript to set the name in the Home banner.
// It will first check URL param 'name' -> then localStorage -> then prompt.
(function setWelcomeName() {
  function fromUrlParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  }
  let name = fromUrlParam('name') || localStorage.getItem('visitorName');
  if (!name) {
    // prompt only once per session to fulfill requirement
    try {
      name = prompt('Masukkan nama Anda untuk menyapa di halaman utama (biarkan kosong jika tidak ingin):');
    } catch(e) {
      name = '';
    }
  }
  if (name) {
    document.getElementById('welcome-text').innerText = `Hi ${name}, Welcome To Website`;
    localStorage.setItem('visitorName', name);
  }
})();

// 2) Form validation and output rendering
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('messageForm');
  const output = document.getElementById('output');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const birthdate = document.getElementById('birthdate').value;
    const gender = document.getElementById('gender').value;
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !birthdate || !gender || !message) {
      alert('Semua field harus diisi dengan benar.');
      return;
    }

    // Format date to readable form
    const birth = new Date(birthdate);
    const birthStr = birth.toLocaleDateString();

    // Current time
    const now = new Date();
    const nowStr = now.toString();

    // Build output HTML
    output.innerHTML = `
      <p><strong>Current Time:</strong> ${nowStr}</p>
      <p><strong>Nama:</strong> ${escapeHtml(name)}</p>
      <p><strong>Tanggal Lahir:</strong> ${escapeHtml(birthStr)}</p>
      <p><strong>Jenis Kelamin:</strong> ${escapeHtml(gender)}</p>
      <p><strong>Pesan:</strong></p>
      <div class="message-box">${escapeHtml(message).replace(/\n/g,'<br>')}</div>
    `;

    // Keep accessible focus
    output.focus();
  });

  // simple XSS-safe function to escape text
  function escapeHtml(unsafe) {
    return unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});
