let cont = document.querySelector(".btl");
let hello = document.querySelectorAll(".hello");
let audio = new Audio("sound.mp3");
let btn = document.querySelector(".btn");
let pop = document.querySelector(".pop");

btn.addEventListener("click", () => {
  cont.classList.add("anime");
  console.log("hello world");
  btn.disabled = true;
  setTimeout(() => {
    cont.classList.remove("anime");
    cont.classList.add("end");
    btn.disabled = false;
  }, 5000);
  setTimeout(() => {
    cont.classList.remove("end");
    pop.classList.remove("remove");
  }, 7000);
});
hello.forEach((btn) => {
  btn.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.play();
  });
});
