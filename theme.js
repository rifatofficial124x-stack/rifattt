(function(){document.addEventListener('DOMContentLoaded',function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('svg.scene').forEach(function(s){s.pauseAnimations&&s.pauseAnimations()})});var K="theme",d=document.documentElement,T=["renewable","classic","midnight","forest","sunset"];
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function apply(t){d.setAttribute("data-theme",t);document.querySelectorAll(".themes button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.t===t)})}
var t=get();if(T.indexOf(t)<0)t=matchMedia("(prefers-color-scheme:dark)").matches?"midnight":"renewable";
d.setAttribute("data-theme",t);
document.addEventListener("DOMContentLoaded",function(){apply(t);
document.querySelectorAll(".themes button").forEach(function(b){b.onclick=function(){apply(b.dataset.t);try{localStorage.setItem(K,b.dataset.t)}catch(e){}}});
document.querySelectorAll("[data-copy]").forEach(function(b){b.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){b.textContent="Link copied"},function(){})}})})})();
