<script src="script.js"></script>
const form = document.getElementById("contactForm");

const namaInput = document.getElementById("nama");
const teleponInput = document.getElementById("telepon");
const emailInput = document.getElementById("email");
const pesanInput = document.getElementById("pesan");

const namaError = document.getElementById("namaError");
const teleponError = document.getElementById("teleponError");
const emailError = document.getElementById("emailError");
const pesanError = document.getElementById("pesanError");

const successMessage = document.getElementById("successMessage");

function clearErrors() {
  const errorMessages = document.querySelectorAll(".error-message");
  errorMessages.forEach(msg => msg.textContent = "");

  [namaInput, teleponInput, emailInput, pesanInput].forEach(input => {
    input.style.border = "1px solid #ccc";
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // ⛔ Mencegah reload halaman

  clearErrors(); // reset error sebelumnya
  successMessage.style.display = "none";

  let valid = true;

  // VALIDASI NAMA
  if (namaInput.value.trim() === "") {
    namaError.textContent = "Nama tidak boleh kosong.";
    namaInput.style.border = "2px solid red";
    valid = false;
  }

  // VALIDASI TELEPON
  if (teleponInput.value.trim() === "") {
    teleponError.textContent = "Nomor telepon tidak boleh kosong.";
    teleponInput.style.border = "2px solid red";
    valid = false;
  }

  // VALIDASI EMAIL
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email tidak boleh kosong.";
    emailInput.style.border = "2px solid red";
    valid = false;
  } else if (!emailInput.value.includes("@")) {
    emailError.textContent = "Format email tidak valid.";
    emailInput.style.border = "2px solid red";
    valid = false;
  }

  // VALIDASI PESAN
  if (pesanInput.value.trim() === "") {
    pesanError.textContent = "Pesan tidak boleh kosong.";
    pesanInput.style.border = "2px solid red";
    valid = false;
  }

  // Jika semua valid → tampilkan pesan sukses
  if (valid) {
    successMessage.style.display = "block";

    // Kosongkan form
    form.reset();
  }
});
