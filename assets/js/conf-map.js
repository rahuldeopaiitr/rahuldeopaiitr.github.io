/* ============================================================
   CRaWL — Conference & talk hotspot map
   Place at: assets/js/conf-map.js
   Needs Leaflet (loaded from CDN in conferences.html) and:
     <div id="confMap"></div>

   VENUES is derived from the two lists on this page.
   When you add an entry to a list, bump the matching c/t below
   (c = conference presentations, t = training sessions delivered).

   ENGLISH-ONLY LABELS
   The basemap carries no text at all. OpenStreetMap-derived
   tiles label each place in its own language — Wien, Ελλάδα,
   東京, नई दिल्ली — and no setting turns that off, because the
   names are baked into the tile images. So the labels come off
   the map entirely and the only words on it are the ones in
   VENUES below, written by us, in English.

   Place names appear beside each circle from zoom 3 upward,
   and on hover at any zoom.
   ============================================================ */
(function () {
  "use strict";

  var VENUES = [
    // --- Europe ---
    { name: "Vienna, Austria",        lat: 48.21,  lng: 16.37,   c: 3, t: 0 },
    { name: "Trieste, Italy",         lat: 45.65,  lng: 13.78,   c: 1, t: 0 },
    { name: "Bolzano, Italy",         lat: 46.50,  lng: 11.35,   c: 1, t: 0 },

    // --- Americas ---
    { name: "New Orleans, USA",       lat: 29.95,  lng: -90.07,  c: 1, t: 0 },
    { name: "San Francisco, USA",     lat: 37.77,  lng: -122.42, c: 1, t: 0 },
    { name: "Florianópolis, Brazil",  lat: -27.60, lng: -48.55,  c: 1, t: 0 },

    // --- Africa ---
    { name: "Kigali, Rwanda",         lat: -1.94,  lng: 30.06,   c: 1, t: 0 },

    // --- Asia ---
    { name: "Chiba, Japan",           lat: 35.61,  lng: 140.12,  c: 1, t: 0 },

    // --- India ---
    { name: "Roorkee",                lat: 29.87,  lng: 77.89,   c: 2, t: 2 },
    { name: "New Delhi",              lat: 28.61,  lng: 77.21,   c: 1, t: 0 },
    { name: "Indore",                 lat: 22.72,  lng: 75.86,   c: 1, t: 0 },
    { name: "Chennai",                lat: 13.08,  lng: 80.27,   c: 0, t: 1 }
    // ACS Fall 2025 (virtual) has no fixed venue, so it is not plotted.
    // AGU26 (online poster) is plotted at the meeting venue, San Francisco.
  ];

  var NAVY = "#08264A", BLUE = "#2f7fd4";

  function radius(total) {            // area-proportional, so 10 does not swamp 1
    return 6 + Math.sqrt(total) * 4.2;
  }

  function init() {
    var el = document.getElementById("confMap");
    if (!el || typeof L === "undefined") return;

    var map = L.map(el, {
      scrollWheelZoom: false,          // page scroll keeps working over the map
      worldCopyJump: true,
      minZoom: 1
    }).setView([25, 30], 2);

    /* light_nolabels: coastlines, borders and land only — no place names,
       in any language. Same cartography as before, text removed. */
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
      attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
      maxZoom: 16
    }).addTo(map);

    /* our own labels, in English, kept on their own layer so they can come
       and go with the zoom rather than pile up on top of each other */
    var labels = L.layerGroup();
    var LABEL_FROM = 3;

    var group = [];
    VENUES.forEach(function (v) {
      var total = v.c + v.t;
      if (!total) return;

      var m = L.circleMarker([v.lat, v.lng], {
        radius: radius(total),
        color: NAVY,
        weight: 1.4,
        fillColor: BLUE,
        fillOpacity: 0.55
      }).addTo(map);

      var lines = [];
      if (v.c) lines.push(v.c + (v.c === 1 ? " presentation" : " presentations"));
      if (v.t) lines.push(v.t + (v.t === 1 ? " training session" : " training sessions"));

      m.bindPopup("<b>" + v.name + "</b><br>" + lines.join("<br>"));
      m.bindTooltip(v.name + " · " + total, { direction: "top", offset: [0, -4] });

      L.marker([v.lat, v.lng], {
        interactive: false,
        keyboard: false,
        icon: L.divIcon({
          className: "conf-label",
          html: '<span>' + v.name + '</span>',
          iconSize: [0, 0],
          iconAnchor: [-(radius(total) + 4), 7]
        })
      }).addTo(labels);
      m.on("mouseover", function () { this.setStyle({ fillOpacity: 0.85 }); });
      m.on("mouseout", function () { this.setStyle({ fillOpacity: 0.55 }); });
      group.push(m);
    });

    if (group.length) {
      map.fitBounds(L.featureGroup(group).getBounds(), { padding: [40, 40] });
    }

    function labelsForZoom() {
      var on = map.getZoom() >= LABEL_FROM;
      if (on && !map.hasLayer(labels)) map.addLayer(labels);
      else if (!on && map.hasLayer(labels)) map.removeLayer(labels);
    }
    map.on("zoomend", labelsForZoom);
    labelsForZoom();

    // click once to enable wheel zoom, so the map does not hijack scrolling
    map.on("click", function () { map.scrollWheelZoom.enable(); });
    map.on("mouseout", function () { map.scrollWheelZoom.disable(); });

    var totals = VENUES.reduce(function (a, v) {
      a.c += v.c; a.t += v.t; a.n += (v.c + v.t) ? 1 : 0; return a;
    }, { c: 0, t: 0, n: 0 });

    var note = document.getElementById("confMapNote");
    if (note) {
      note.textContent = totals.c + " conference presentations and " + totals.t +
        " training sessions across " + totals.n + " locations. Circle size shows the number at each place; " +
        "zoom in for the place names.";
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
