const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// let myAge =30;
// myAge=32;
// const myGender = "female"
// myGender = "female"

gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
  // alert("마우스 올라왔음");
});

gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});
const videos = document.querySelectorAll(".video-box video");

videos.forEach((video) => {
  video.addEventListener("mouseenter", () => {
    video.play();
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
    // video.currentTime = 0;
  });

  video.addEventListener("loadeddata", () => {
    video.pause();
  });
});
