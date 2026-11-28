/* ==========================================================
   Rahul Deopa — research videos
   File: assets/js/videos.js
   ----------------------------------------------------------
   Each card shows the YouTube thumbnail only. YouTube itself
   loads when the reader presses play, so the page stays light.

   TO ADD A VIDEO: copy one <div class="vcard" data-yt="…">
   block in research.html and put the new video ID (the part
   after youtu.be/) in data-yt. Nothing else to edit.
   ========================================================== */
(function () {
  "use strict";

  var PLAY = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';

  [].forEach.call(document.querySelectorAll(".vcard[data-yt]"), function (card, i) {
    var id = card.getAttribute("data-yt");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "Play research video " + (i + 1));
    btn.innerHTML = '<img src="https://img.youtube.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy">' + PLAY;
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      f.title = "Research video " + (i + 1);
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      card.innerHTML = "";
      card.appendChild(f);
    });
    card.appendChild(btn);
  });
})();
