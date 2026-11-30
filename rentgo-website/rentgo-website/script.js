// Interaksi landing page
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));

document.querySelectorAll('.vehicle-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.vehicle-tab').forEach(t => t.classList.remove('selected'));
    tab.classList.add('selected');
  });
});
const searchForm = document.getElementById('searchForm');
if (searchForm) searchForm.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('searchMessage').textContent = 'Pencarian berhasil disiapkan. Silakan login untuk melihat katalog kendaraan.';
});

// Interaksi halaman login dan verifikasi
const byId = id => document.getElementById(id);
const toast = byId('toast');
function notify(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(notify.timer);
  notify.timer = window.setTimeout(() => toast.classList.remove('show'), 3200);
}
const password = byId('password');
const togglePassword = byId('togglePassword');
if (togglePassword && password) togglePassword.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePassword.textContent = show ? '◎' : '◉';
  togglePassword.setAttribute('aria-label', show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
});
const studentCheck = byId('studentCheck');
if (studentCheck) studentCheck.addEventListener('change', () => {
  const fields = byId('studentFields');
  fields.classList.toggle('disabled', !studentCheck.checked);
  byId('campus').disabled = !studentCheck.checked;
  byId('nim').disabled = !studentCheck.checked;
});
const accountForm = byId('accountForm');
if (accountForm) accountForm.addEventListener('submit', e => {
  e.preventDefault();
  if (studentCheck.checked && (!byId('campus').value.trim() || !byId('nim').value.trim())) {
    byId('accountMessage').textContent = 'Isi perguruan tinggi dan NIM untuk klaim diskon mahasiswa.';
    return;
  }
  byId('accountMessage').textContent = '';
  byId('stepOne').classList.add('hidden');
  byId('stepTwo').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
  notify('Data akun tersimpan sementara. Lanjut unggah dokumen.');
});
document.querySelectorAll('.upload-box input[type=file]').forEach(input => {
  input.addEventListener('change', () => {
    const label = input.closest('.upload-box');
    const name = label.querySelector('.file-name');
    if (input.files && input.files[0]) {
      name.textContent = '✓ ' + input.files[0].name;
      name.style.color = '#209b7d';
    } else {
      name.textContent = 'Pilih file';
    }
  });
});
const backToAccount = byId('backToAccount');
if (backToAccount) backToAccount.addEventListener('click', () => {
  byId('stepTwo').classList.add('hidden');
  byId('stepOne').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
});
const finishVerification = byId('finishVerification');
if (finishVerification) finishVerification.addEventListener('click', () => {
  const uploads = [...document.querySelectorAll('.upload-box input[type=file]')];
  const missing = uploads.filter(input => !input.files || !input.files.length);
  if (missing.length) {
    byId('uploadMessage').textContent = 'Mohon unggah semua 4 dokumen terlebih dahulu.';
    notify('Masih ada dokumen yang belum diunggah.');
    return;
  }
  byId('uploadMessage').textContent = '';
  const names = uploads.map(input => input.files[0].name);
  const list = byId('uploadedList');
  list.innerHTML = '';
  names.forEach(name => {
    const item = document.createElement('div');
    item.className = 'uploaded-item';
    item.textContent = '✓  ' + name;
    list.appendChild(item);
  });
  byId('stepTwo').classList.add('hidden');
  byId('stepThree').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
  notify('Berhasil! Verifikasi simulasi selesai.');
});
const goCatalog = byId('goCatalog');
if (goCatalog) goCatalog.addEventListener('click', () => {
  byId('successMessage').textContent = 'Akun RentGo siap digunakan. Kamu akan diarahkan ke halaman utama.';
  notify('Pendaftaran RentGo berhasil!');
  window.setTimeout(() => window.location.href = 'index.html#cari', 1400);
});
