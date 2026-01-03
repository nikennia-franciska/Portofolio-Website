function validasiForm() {
  let nama = document.getElementById("nama").value;
  let email = document.getElementById("email").value;
  let pesan = document.getElementById("pesan").value;

  if (nama === "" || email === "" || pesan === "") {
    alert("Semua data wajib diisi!");
    return false;
  }

  alert("Pesan berhasil dikirim!");
  return true;
}