// Welcome Text dengan nama otomatis
document.addEventListener("DOMContentLoaded", () => {
  let name = prompt("Masukkan Nama Anda:");
  if (name) {
    document.getElementById("welcomeText").textContent = "Hi " + name + ", Welcome To PT Dennison Website";
  }

  // Set waktu sekarang di box kanan
  document.getElementById("timeNow").textContent = new Date().toString();
});

// Validasi Form
document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let dob = document.getElementById("dob").value;
  let gender = document.querySelector("input[name='gender']:checked");
  let message = document.getElementById("message").value;

  if (!name || !dob || !gender || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  document.getElementById("result").innerHTML = `
    <p><b>Current time:</b> ${new Date().toString()}</p>
    <p><b>Nama:</b> ${name}</p>
    <p><b>Tanggal Lahir:</b> ${dob}</p>
    <p><b>Jenis Kelamin:</b> ${gender.value}</p>
    <p><b>Pesan:</b> ${message}</p>
  `;
});
