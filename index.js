const posArr = [1, 2, 3, 4, 6, "wide", "out"];

const btn = document.getElementById("btnID");

btn.addEventListener("click", () => {
  console.log(posArr[Math.floor(Math.random() * 7)]);
});
