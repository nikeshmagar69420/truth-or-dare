let cont = document.querySelector(".btl");
let hello = document.querySelectorAll(".hello");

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
const video = document.createElement("video");
video.src = "vid.mp4";
video.style.display = "none";
video.preload = "auto";

video.style.position = "fixed";
video.style.top = "0";
video.style.left = "0";
video.style.width = "100vw";
video.style.height = "100dvh";
video.style.objectFit = "cover";
video.style.zIndex = "999";
document.body.appendChild(video);
video.load();
hello.forEach((btn) => {
  btn.addEventListener("click", () => {
    pop.classList.add("remove");

    video.style.display = "block";
    video.currentTime = 0;
    video.play();
  });
});
video.addEventListener("ended", () => {
  video.style.display = "none";
});
