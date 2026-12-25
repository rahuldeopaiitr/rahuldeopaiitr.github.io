/* ==========================================================
   Joint resilience explorer (training.html#joint-resilience)
   ----------------------------------------------------------
   To change a preset: edit data-h (R_H x 100), data-m (R_M x 100)
   and data-o (overlap, %) on its button in training.html.
   ========================================================== */
(function(){
  var $=function(i){return document.getElementById(i)},
      g=$("jr-grid"), C=["var(--jr-safe)","var(--jr-false)","var(--jr-comp)","var(--jr-hyd)"], i;
  for(i=0;i<100;i++) g.appendChild(document.createElement("div"));
  function draw(){
    var h=+$("jr-h").value, m=+$("jr-m").value, o=+$("jr-o").value,
        uh=100-h, um=100-m,
        lo=Math.max(0,uh+um-100), hi=Math.min(uh,um),
        cp=Math.round(lo+(hi-lo)*o/100),
        n=[100-uh-um+cp, um-cp, cp, uh-cp], k=0, s, j;
    for(s=0;s<4;s++){ for(j=0;j<n[s];j++) g.children[k++].style.background=C[s];
      $("jr-c"+s).textContent=n[s]+" of 100"; }
    $("jr-ho").textContent=(h/100).toFixed(2);
    $("jr-mo").textContent=(m/100).toFixed(2);
    $("jr-oo").textContent=o+"%";
    $("jr-rj").textContent=(n[0]/100).toFixed(2);
    $("jr-di").textContent=(n[1]/100).toFixed(2);
    $("jr-ms").textContent=um? Math.round(100*n[1]/um)+"%" : "\u2013";
    $("jr-od").textContent=(h-m>0?"+":"")+((h-m)/100).toFixed(2);
    $("jr-bounds").innerHTML="With these two scores, R<sub>J</sub> can only lie between "
      +(Math.max(0,h+m-100)/100).toFixed(2)+" and "+(Math.min(h,m)/100).toFixed(2)
      +". The overlap slider moves it inside that range.";
    var txt;
    if(n[1]===0) txt="Nothing is hidden: every contaminated resident-hour is also flagged as hydraulically unsafe.";
    else if(n[0]>=70) txt="The system looks good, yet "+n[1]+" of every 100 resident-hours sit in water a depth map calls safe while it is above the microbial limit.";
    else if(n[0]<=20) txt="The system is critical on both counts, and "+n[1]+" in 100 resident-hours are unsafe in a way a depth map would not show.";
    else txt=n[1]+" of every 100 resident-hours are false-safe: wadeable water above the microbial limit.";
    $("jr-read").textContent=txt;
    g.setAttribute("aria-label","Of 100 resident-hours: "+n[0]+" safe on both counts, "+n[1]
      +" false-safe, "+n[2]+" compound, "+n[3]+" hydraulic only.");
    $("jr-live").textContent="Joint resilience "+(n[0]/100).toFixed(2)+", decoupling index "+(n[1]/100).toFixed(2)+".";
    var p=$("jr-presets").getElementsByTagName("button");
    for(i=0;i<p.length;i++) p[i].setAttribute("aria-pressed", (+p[i].dataset.h===h && +p[i].dataset.m===m)?"true":"false");
  }
  ["jr-h","jr-m","jr-o"].forEach(function(id){ $(id).addEventListener("input",draw); });
  var btns=$("jr-presets").getElementsByTagName("button");
  for(i=0;i<btns.length;i++) btns[i].addEventListener("click",function(){
    $("jr-h").value=this.dataset.h; $("jr-m").value=this.dataset.m;
    $("jr-o").value=this.dataset.o||100; draw(); });
  draw();
})();
