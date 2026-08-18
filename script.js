/* =========================================
   TAP TO OPEN
========================================= */

const cover = document.getElementById("cover");

const invitation =
  document.getElementById("invitation");

const openButton =
  document.getElementById("openInvitation");


openButton.addEventListener("click", function () {

  cover.classList.add("hide");

  setTimeout(function () {

    invitation.classList.add("visible");

    document.body.style.overflow = "auto";

  }, 400);

});


/* Prevent scrolling while cover is visible */

document.body.style.overflow = "hidden";



/* =========================================
   WEDDING COUNTDOWN
========================================= */

/*
   Change this to your wedding date.

   Format:

   Month Day, Year HH:MM:SS
*/

const weddingDate =
  new Date("December 20, 2026 09:30:00").getTime();



function updateCountdown() {

  const now =
    new Date().getTime();

  const distance =
    weddingDate - now;


  if (distance <= 0) {

    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    return;

  }


  const days =
    Math.floor(
      distance / (1000 * 60 * 60 * 24)
    );


  const hours =
    Math.floor(
      (distance / (1000 * 60 * 60)) % 24
    );


  const minutes =
    Math.floor(
      (distance / (1000 * 60)) % 60
    );


  const seconds =
    Math.floor(
      (distance / 1000) % 60
    );


  document.getElementById("days")
    .textContent = String(days).padStart(2, "0");


  document.getElementById("hours")
    .textContent = String(hours).padStart(2, "0");


  document.getElementById("minutes")
    .textContent = String(minutes).padStart(2, "0");


  document.getElementById("seconds")
    .textContent = String(seconds).padStart(2, "0");

}


updateCountdown();

setInterval(updateCountdown, 1000);

const revealElements =
  document.querySelectorAll(
    ".section, .event-card, .photo-section, .venue-card, .note, .gallery-grid img"
  );


const observer =
  new IntersectionObserver(

    function(entries) {

      entries.forEach(function(entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("reveal");

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.15
    }

  );


revealElements.forEach(function(element) {

  observer.observe(element);

});