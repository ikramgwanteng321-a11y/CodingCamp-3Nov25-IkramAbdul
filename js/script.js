window.onload = function() {
  // Cek apakah nama sudah pernah disimpan di sessionStorage
  if (!sessionStorage.getItem('username')) {
    let name = prompt("Please enter your name:");

    if (name != null && name.trim() !== "") {
      sessionStorage.setItem('username', name); // simpan di session
      document.getElementById('welcome-speech').innerHTML =
        'Hello ' + name + ', welcome to our website!';
    }
  } else {
    // kalau sudah pernah isi, langsung tampilkan tanpa prompt
    let savedName = sessionStorage.getItem('username');
    document.getElementById('welcome-speech').innerHTML =
      'Hello ' + savedName + ', welcome back!';
  }
};
const form = document.getElementById('messageForm');
const output = document.getElementById('output');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const birthdate = document.getElementById('birthdate').value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const message = document.getElementById('message').value;

  const currentTime = new Date().toString();

  output.innerHTML = `
    <p><strong>Current time :</strong> ${currentTime}</p>
    <p><strong>Nama :</strong> ${name}</p>
    <p><strong>Tanggal Lahir :</strong> ${birthdate}</p>
    <p><strong>Jenis Kelamin :</strong> ${gender}</p>
    <p><strong>Pesan :</strong> ${message}</p>
  `;

  form.reset();
});