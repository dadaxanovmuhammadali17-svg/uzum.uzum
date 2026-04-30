function search() {
  const input = document.querySelector(".searchh");
  const value = input.value.toLowerCase().trim();

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();

    if (text.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

function ochishSidebar() {
  document.getElementById("sidebar").style.left = "0";
}

function yopishSidebar() {
  document.getElementById("sidebar").style.left = "-280px";
}