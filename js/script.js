// One JavaScript file for all pages.
// The HTML calls these functions with onclick and onsubmit.

// ----- 1. Mobile menu -----
function toggleMenu() {
  const menu = document.getElementById("menu");

  if (menu.className === "open") {
    menu.className = "";       // close
  } else {
    menu.className = "open";   // open
  }
}

// ----- 2. Video popup -----
function openVideo(id, title, shape) {
  document.getElementById("video-title").innerHTML = title;
  document.getElementById("video-frame").className = shape;   // "tall" or "wide"
  document.getElementById("video-frame").src = "https://drive.google.com/file/d/" + id + "/preview";
  document.getElementById("video-link").href = "https://drive.google.com/file/d/" + id + "/view";
  document.getElementById("video-popup").style.display = "flex";
}

function closeVideo() {
  document.getElementById("video-popup").style.display = "none";
  document.getElementById("video-frame").src = "about:blank";   // stops the video
}

// ----- 3. Picture popup -----
function openImage(path, title) {
  document.getElementById("big-image").src = path;
  document.getElementById("image-title").innerHTML = title;
  document.getElementById("image-popup").style.display = "flex";
}

function closeImage() {
  document.getElementById("image-popup").style.display = "none";
}

// ----- 4. Project filters -----
function filterProjects(type) {
  const projects = document.getElementsByClassName("project");
  let shown = 0;

  for (let i = 0; i < projects.length; i++) {
    if (type === "all" || projects[i].className.includes(type)) {
      projects[i].style.display = "block";
      shown = shown + 1;
    } else {
      projects[i].style.display = "none";
    }
  }

  // show a message when nothing matches
  if (shown === 0) {
    document.getElementById("no-results").style.display = "block";
  } else {
    document.getElementById("no-results").style.display = "none";
  }
}


