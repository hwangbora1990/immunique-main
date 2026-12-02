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
const btnLanguage = document.querySelector(".btn-language");
const language = document.querySelector(".language");

btnLanguage.addEventListener("click", () => {
  language.classList.toggle("on");
});

// const videos = document.querySelectorAll(".video-box video");
// // console.log(videos);

// // 조건문 / 반복문
// // for (let i = 0; i < 10; i++) {
// //   console.log(i);
// // }
// forEach는 숫자없이 접근하는 반복문
// videos.forEach((video) => {
//   video.addEventListener("mouseenter", () => {
//     video.play();
//   });

//   video.addEventListener("mouseleave", () => {
//     video.pause();
//video.currentTime = 0;
// });

//   video.addEventListener("loadeddata", () => {
//     video.pause();
//   });
// });

// 자바 스크립트 내장함수
// console.log("나는 콘솔창에 출력됩니다");

// function aaa() {
//   console.log("aaa");
// }
// function aaa() {
//   console.log("bbb");
// }
// aaa();

// const videos = document.querySelectorAll(".video-box video");
// for (let i = 0; i < 3; i++) {
//   console.log(i);
//   videos[i].addEventListener("mouseenter", () => {
//     videos[i].play();
//   });
//   videos[i].addEventListener("mouseleave", () => {
//     videos[i].pause();
//   });
// }
