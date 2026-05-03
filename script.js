// buka undangan + musik
function openInvite() {
  let music = document.getElementById("music");

  music.play().catch(() => {});

  document.getElementById("opening").style.opacity = "0";
  document.getElementById("opening").style.pointerEvents = "none";

  setTimeout(() => {
    document.getElementById("opening").style.display = "none";
    document.getElementById("content").style.display = "block";
  }, 500);

  document.body.classList.add("opened");
}

const opening = document.getElementById("opening");
opening.addEventListener("click", openInvite);

// countdown
var countDate = new Date("June 10, 2026 08:00:00").getTime();

setInterval(function() {
  var now = new Date().getTime();
  var distance = countDate - now;

  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
  var minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
  var seconds = Math.floor((distance % (1000*60)) / 1000);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;

}, 1000);

// copy rekening
function copyRek(nomor) {
  navigator.clipboard.writeText(nomor);
  alert("Nomor rekening berhasil disalin!");
}

// popup galeri
document.querySelectorAll(".insta-slider img").forEach(img => {
  img.onclick = function() {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popup-img").src = this.src;
  }
});

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// ucapan
function kirimUcapan(e) {
  e.preventDefault();

  let nama = document.getElementById("nama").value;
  let hadir = document.getElementById("kehadiran").value;
  let pesan = document.getElementById("pesan").value;

  let box = document.createElement("div");
  box.classList.add("item-ucapan");

  box.innerHTML = `
    <b>${nama}</b> (${hadir}) <br>
    ${pesan}
  `;

  document.getElementById("list-ucapan").appendChild(box);

  document.getElementById("nama").value = "";
  document.getElementById("kehadiran").value = "";
  document.getElementById("pesan").value = "";
}

