// console.log("Script runnung");

// var video = document.getElementById("myVideo");
// var btn = document.getElementById("myBtn");

// function myFunction() {
//   if (video.paused) {
//     video.play();
//     btn.innerHTML = "Pause";
//   } else {
//     video.pause();
//     btn.innerHTML = "Play";
//   }
// }


const navbar = document.querySelector(".navbar");
const logo = document.getElementsByClassName("logo")
const socLinks = document.querySelector(".link-icon");
const searchBox = document.querySelector('.searchbox');
// console.log(searchBox.children[0]);

// console.log(logo[0].children[0].children[0]);
// console.log(logo[0].children[0]);
// console.log(socLinks);

// window.addEventListener("scroll", ()=>{

if (navbar != null) {
  console.log(navbar);

  window.addEventListener("scroll", () => {
    // console.log(navbar);
    if (document.documentElement.scrollTop > 10) {
      // alert("Scrolling... Top")
      document.querySelector(".topBtn").style.display = "block";
      // document.querySelector(".topBtn").style.opacity = 1;

      // document.getElementById().style.opacity = "1"
      navbar.style.height = "68px";
      // logo[0].children[0].style.width = "15%";
      logo[0].children[0].children[0].style.width = '100%';
      socLinks.style.display = "none";
      searchBox.children[0].style.backgroundColor = '#202022'
      searchBox.children[0].style.color = '#fff'
      // console.log(logo);

      document.querySelector(".follower-link").style.display = "inline";
      // socLinks.classList.add("soc-link");


    } else if (document.documentElement.scrollTop == 0) {
      document.querySelector(".topBtn").style.display = "none";
      navbar.style.height = null;
      // logo[0].children[0].style.width = null;
      logo[0].children[0].children[0].style.width = null;
      socLinks.style.display = null;
      document.querySelector(".follower-link").style.display = "none";
      socLinks.classList.remove("soc-link");
      searchBox.children[0].style.backgroundColor = null;
      searchBox.children[0].style.color = null;






      // logo[0].style.width = null;
    }

    // else{
    //   alert("Scrolling... Bottom")

    // }





  });
}
const followerLink = document.querySelector(".follower-link");
if (followerLink != null) {

  followerLink.addEventListener("click", function () {
    // socLinks.style.display = "block";
    // socLinks.style.display = null;

    // socLinks.classList.replace("link-icon", "soc-link-hide");

    // socLinks.classList.remove("link-icon");
    if (socLinks.style.display == "none") {
      // socLinks.classList.replace("link-icon", "soc-link");
      socLinks.classList.add("soc-link");
      socLinks.style.display = "block";
      // socLinks.style.opacity = 1;
    }
    else {
      socLinks.classList.remove("soc-link")
      socLinks.style.display = "none";

    }
    // socLinks.classList.replace("link-icon", "soc-link-hide");



    // alert("Hello")

  });
}

// else{
//   alert("Scrolling... Bottom")
// }
// var day = document.getElementById("day");

var date = new Date();
// console.log(date.getDay());
// document.getElementById("day").innerText = date.getDay();


// document.getElementById("hour").innerText = date.setHours("12", "12", "2")
// document.getElementById("hour").innerText = date.getHours();
// document.getElementById("mintue").innerText = date.getMinutes();

// setTimeout(() => {
//   document.getElementById("seco").innerText = date.getSeconds();
// }, 100);
// console.log(date.getMinutes());

// console.log(date.setHours("1"));
// console.log(date.getHours());

// console.log(date.getHours());
// const n =  document.getElementById("main-locate-service");
// console.log(n);
// console.log(date.getSeconds());

// console.log(Date.now().toString())


// var slides = document.querySelectorAll(".slide");
// var btns = document.querySelectorAll(".slide-btn");
// let currentSlide = 1;
// console.log(btns);

//javaSccrip image slider manual navigation
// var manualNav = ()=>{}
// var manualNav = function (manual) {

//   slides.forEach((slide) => {
//     slide.classList.remove("active");

//     btns.forEach((btn) => {
//       btn.classList.remove("active");
//     });

//   });

//   slides[manual].classList.add("active");
//   btns[manual].classList.add("active");
// }
// btns.forEach((btn, i) => {
//   btn.addEventListener("click", () => {
//     manualNav(i);
//     currentSlide = i;
//     // console.log(btn);
//     // alert("hello sider");
//   });
// });


// const blogSec =  document.getElementById("blog");
const blogSec = document.getElementsByClassName("blog-sec-btn");

const newInfo = document.getElementsByClassName("news-info-child");
// console.log(newInfo)

// console.log(newInfo[0].children);
// console.log(newInfo[0].firstChild.parentElement);


// blogSec[0].addEventListener("click", ()=>{
//   // alert("Hcanno")
//   // event.preventDefault(); not reload
//   // document.readyState
//   // document.querySelector(".boder-news").style.display = "none"
//  newInfo[0].classList.add("abc")

// });


// const navHomesBtn =  document.getElementsByClassName("tab-nav")[0].children[1].children[0]
// console.log("")
//audio
const music = document.querySelector("audio");
const play = document.getElementById("play");
const current_Time = document.getElementById("current-time");

const total_duration = document.getElementById("duration");
const progress_div = document.getElementById("progressBars");
const progress = document.getElementById("progressBtn");

const progresInner = document.getElementById("progres-inner");


// const prev = document.getElementById("prev");
// const next = document.getElementById("next");

var isPlaying = false;
function playMusic() {
  // alert("Playing");
  // const a = music.play();
  isPlaying = true;
  play.classList.replace("fa-play", "fa-pause")
  music.play();
  // console.log(a);

}
function pauseMusic() {
  // alert("Pause");
  isPlaying = false;
  play.classList.replace("fa-pause", "fa-play")
  music.pause();

}

// progress.style.backgroundColor = "white";

if (play != null) {


  play.addEventListener("click", () => {
    // alert("Plasying")
    // isPlaying = true;
    // music.start();

    if (isPlaying) {
      pauseMusic()
    } else {
      playMusic();
    }
    //  isPlaying ? pauseMusic() : playMusic();
  });
}

if (music != null) {
  music.addEventListener("timeupdate", (event) => {
    // console.log(event.srcElement.duration);
    // object destructing
    // let currentTime = {duration:totalDurations} = music;
    // let {duration:totalDurations} = music;
    let { currentTime, duration: totalDurations } = event.srcElement;
    let progress_time = (currentTime / totalDurations) * 100;

    progress.style.width = `${progress_time}%`;
    // progresInner.style.maxWidth = `${progress_time}%`;
    // progresInner.style.left = `${progress_time}%`;

    // progresInner.style.left = event.srcElement.duration
    // progresInner.style.width = `${progress_time}%`;

    progress.style.backgroundColor = "red";
    let min_duration = Math.floor(totalDurations / 60);
    let sec_duration = Math.floor(totalDurations % 60);

    let to_duration = `${min_duration} : ${sec_duration}`;

    if (totalDurations) {
      total_duration.textContent = `${to_duration}`;
    }
    let min_CurrentTime = Math.floor(currentTime / 60);
    let sec_CurrentTime = Math.floor(currentTime % 60);
    if (sec_CurrentTime < 10) {
      sec_CurrentTime = `0${sec_CurrentTime}`;
      // console.log(sec_CurrentTime);

    }
    let to_CurrentTime = `${min_CurrentTime} : ${sec_CurrentTime}`;

    current_Time.textContent = `${to_CurrentTime}`;

    // let move_progress = (event.offsetX / event.srcElement.clientWidth ) * totalDurations
    // console.log(totalDurations);
    // console.log(move_progress);
    // music.currentTime = move_progress;

  });
}

if (progress_div != null) {
  progress_div.addEventListener("click", (event) => {
    console.log(event);
    let { duration: totalDurations } = music;
    let move_progress = (event.offsetX / event.srcElement.clientWidth) * totalDurations
    // console.log(event.clientX);
    // progresInner.style.width = `${event.clientX}px`;
    console.log(totalDurations);
    console.log(move_progress);
    music.currentTime = move_progress;
  });
}

// progress_div.addEventListener("mousedown", ()=>{
//   // progress_div.title = ""
//   progress_div.style.background = "#888";
// })
// progress_div.addEventListener("mouseup", ()=>{
//   // progress_div.title = ""
//   progress_div.style.background = "#000";
// })




// navHome[1]


// const carasolItem =  document.getElementsByClassName("carousel-inner")[1].children;
// const caraslBtn = document.getElementsByClassName("car-bot")[0].children;

// console.log(carasolItem);


// caraslBtn[0].classList.remove("active"); 
// setTimeout( ()=>{
//   // carasolItem[1].classList.add("active");
//   caraslBtn[1].classList.add("active"); 
//   caraslBtn[0].classList.remove("active"); 
//   setTimeout( ()=>{
//     caraslBtn[2].classList.add("active"); 
//     caraslBtn[1].classList.remove("active"); 
//     setTimeout( ()=>{
//       caraslBtn[3].classList.add("active"); 
//       caraslBtn[2].classList.remove("active"); 

//       setTimeout( ()=>{
//         caraslBtn[0].classList.add("active"); 
//         caraslBtn[3].classList.remove("active"); 

//       },6000)

//     },6000);
//   },6000);
// },6000);
// setTimeout( ()=>{
//   // carasolItem[1].classList.add("active");
//   caraslBtn[2].classList.add("active"); 
//   caraslBtn[1].classList.remove("active"); 

// },6000);



// const caraslBtn = document.getElementsByClassName("car-bot")[0].childNodes;

// if(!carasolItem[1].classList.add("active")){
//   caraslBtn[0].classList.remove("active");
//   caraslBtn[1].classList.add("active");

// }



// console.log(carasolItem[0].className);


// setTimeout(() => {
//   caraslBtn[0].classList.add("active");
// }, 2000);
// caraslBtn[0].addEventListener("click", () => {


//   // caraslBtn[0].classList.add("active"); 

//   caraslBtn[0].classList.add("active");
//   caraslBtn[1].classList.remove("active");
//   caraslBtn[2].classList.remove("active");
//   caraslBtn[3].classList.remove("active");

// });
// caraslBtn[1].addEventListener("click", () => {
//   caraslBtn[0].classList.remove("active");
//   caraslBtn[2].classList.remove("active");
//   caraslBtn[3].classList.remove("active");

//   caraslBtn[1].classList.add("active");
// });
// caraslBtn[2].addEventListener("click", () => {
//   caraslBtn[0].classList.remove("active");
//   caraslBtn[1].classList.remove("active");
//   caraslBtn[3].classList.remove("active");

//   caraslBtn[2].classList.add("active");
// });
// caraslBtn[3].addEventListener("click", () => {
//   caraslBtn[0].classList.remove("active");
//   caraslBtn[1].classList.remove("active");
//   caraslBtn[2].classList.remove("active");
//   caraslBtn[3].classList.add("active");

// });


// console.log(caraslBtn);

// const activeClass = carasolItem[1].classList.add("active");

// console.log(activeClass);


function serciveSec() {
  // alert("Hello")

  document.getElementById("service-main").style.display = "block";
  document.getElementById("desrip-main").style.display = "none";
  document.getElementById("service-main").ariaHidden = true;
  document.getElementById("desrip-main").ariaHidden = false;

  // document.getElementById("main-locate-service").style.border = "3px solid #202020";
  document.getElementById("main-locate-service").classList.add("active");
  document.getElementById("main-locate-descip").classList.remove("active");

}
// document.getElementById("desrip-main");
function descipSec() {
  // alert("Desciption Section");
  document.getElementById("service-main").style.display = "none";
  document.getElementById("desrip-main").style.display = "block";
  document.getElementById("service-main").ariaHidden = false;
  document.getElementById("desrip-main").ariaHidden = true;
  document.getElementById("main-locate-service").classList.remove("active");
  document.getElementById("main-locate-descip").classList.add("active");

  // document.getElementById("service-main").ariaHidden = true;
  // document.getElementById("desrip-main").ariaHidden = false;


}
// const a =  document.getElementById("most-pop");
// document.getElementById("most-pop").addEventListener("click", ()=>{
//   alert("hello")
// })

// console.log(a);

function mostPoP() {
  // document.getElementById("most-rec").style.color = null;
  // const newLocal = "3px solid #00c05f";
  // document.getElementById("most-rec").style.border = null;
  // document.getElementById("most-pop").style.color = "#00c05f";
  // document.getElementById("most-pop").style.border = newLocal;
  document.getElementById('sermon-tab-1').style.display = "none";
  document.getElementById('sermon-tab').style.display = "block";

  document.getElementById("most-rec").classList.remove("active");
  document.getElementById("most-pop").classList.add("active");


}
function mostRec() {
  // alert("Hello Rect")
  // const newLocal = "3px solid #00c05f";
  document.getElementById("most-rec").classList.add("active");
  document.getElementById("most-pop").classList.remove("active");
  // document.querySelector(".custom-post").style.display = "block";

  document.getElementById('sermon-tab-1').style.display = "block";
  document.getElementById('sermon-tab').style.display = "none";



  // document.getElementById("most-rec").style.color = "#00c05f";
  // document.getElementById("most-rec").style.border = newLocal;

  // document.getElementById("most-pop").style.color = null;
  // document.getElementById("most-pop").style.border = null;
}

// document.getElementById("listen-sermon").addEventListener("click", ()=>{
//   alert("hello")

// });

function watchMsg() {
  // alert("Watch");

  // document.getElementById("watch-sermon").classList.add("active");
  document.getElementById("listen-sermon").classList.remove("active");
  document.getElementById("read-sermon").classList.remove("active");
  document.getElementById("download-sermon").classList.remove("active");
  document.getElementById("watch-sermon").classList.add("active");
  document.getElementById("watching").style.display = "block";
  document.getElementById("watching").ariaHidden = true;

  document.getElementById("listening").style.display = "none";
  document.getElementById("listening").ariaHidden = false;

  document.getElementById("reading").style.display = "none";
  document.getElementById("downloading").style.display = "none";



}
function listenMsg() {
  // alert("Listen");
  document.getElementById("listen-sermon").classList.add("active");
  document.getElementById("watch-sermon").classList.remove("active");
  document.getElementById("download-sermon").classList.remove("active");
  document.getElementById("read-sermon").classList.remove("active");

  document.getElementById("listening").style.display = "block";
  document.getElementById("listening").ariaHidden = true;

  document.getElementById("watching").style.display = "none";
  document.getElementById("watching").ariaHidden = false;

  document.getElementById("downloading").style.display = "none";
  document.getElementById("reading").style.display = "none";


}
function readMsg() {
  // alert("Read");
  document.getElementById("read-sermon").classList.add("active");
  document.getElementById("download-sermon").classList.remove("active");
  document.getElementById("listen-sermon").classList.remove("active");
  document.getElementById("watch-sermon").classList.remove("active");



  document.getElementById("reading").style.display = "block";
  document.getElementById("reading").ariaHidden = true;

  document.getElementById("watching").style.display = "none";
  document.getElementById("listening").style.display = "none";
  document.getElementById("downloading").style.display = "none";



}
function downMsg() {
  // alert("Download");
  document.getElementById("download-sermon").classList.add("active");
  document.getElementById("read-sermon").classList.remove("active");
  document.getElementById("listen-sermon").classList.remove("active");
  document.getElementById("watch-sermon").classList.remove("active");



  document.getElementById("downloading").style.display = "block";
  document.getElementById("downloading").ariaHidden = true;

  document.getElementById("reading").style.display = "none";
  document.getElementById("listening").style.display = "none";
  document.getElementById("watching").style.display = "none";


}
