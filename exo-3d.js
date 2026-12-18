// Mannequin 3D : images pré-rendues (départ + arrivée) pour chaque exercice, en femme et en homme.
// Un exercice sans image garde le dessin vectoriel d’origine.
(function(){
var E=window.EXO; if(!E||!E.char)return;
var IDS={"catcow":1,"pelvictilt":1,"bridge":1,"legswing":1,"deepsquat":1,"lunge":1,"squat":1,"bridge1":1,"calfstep":1,"tibraise":1,"plank":1,"sideplank":1,"superman":1,"wallangel":1,"toewalk":1,"shortfoot":1,"anklecircle":1,"hipabd":1,"balance":1,"birddog":1,"wallsit":1,"sidelunge":1,"rdl1":1,"calfbent":1,"prow":1,"chintuck":1,"kneedrive":1,"hipflex":1,"lungeknee":1,"pistol":1,"sideplankleg":1,"heelwalk":1,"legswingL":1,"jumpsquat":1,"jumplunge":1,"pogo":1,"skater":1,"plankTap":1,"ankleknee":1,"hinge":1,"lungefwd":1,"donkey":1,"deadbug":1,"openbook":1,"sphinx":1,"proney":1,"swim":1,"worldlunge":1,"adduct":1,"kneechest":1,"calfwall":1,"hamsupine":1,"downdog":1,"quadstretch":1,"childpose":1};
var KEY="cdz.mannequin";
function gender(){try{return localStorage.getItem(KEY)==="m"?"m":"f";}catch(e){return "f";}}
function src(id,ab){return "img3d/"+gender()+"/"+id+"-"+ab+".webp";}
function has(id){return !!IDS[id];}
function nm(id){var e=E.EX[id];return e?String(e.n).replace(/"/g,""):"";}
function im(id,ab,cls,lazy){return '<img class="m3i '+cls+'" data-id="'+id+'" data-ab="'+ab+'" src="'+src(id,ab)+'" alt=""'+(lazy?' loading="lazy"':'')+' decoding="async" draggable="false">';}
var o1=E.char.one,oT=E.char.thumb,oP=E.char.pair,oA=E.char.animate;
E.char.one=function(id,still){
  if(!has(id))return o1(id,still);
  return '<div class="wfig m3 chf'+(still?' still':' dyn')+'" data-fig="'+id+'" role="img" aria-label="'+nm(id)+'">'+im(id,"a","a")+im(id,"b","b")+'</div>';};
E.char.thumb=function(id){
  if(!has(id))return oT(id);
  return '<span class="m3t">'+im(id,"b","t",true)+'</span>';};
E.char.pair=function(id){
  if(!has(id))return oP(id);
  var e=E.EX[id];function step(n,t,ab){return '<figure class="xs"><figcaption><b>'+n+'</b><span>'+t+'</span></figcaption><div class="wfig m3 still" role="img" aria-label="'+nm(id)+' : étape '+n+'">'+im(id,ab,ab=="a"?"a":"b")+'</div></figure>';}
  if(!e.B)return '<div class="xp">'+step(1,e.l1||"Position tenue","a")+'</div>';
  return '<div class="xp">'+step(1,e.l1||"Départ","a")+step(2,e.l2||"Mouvement","b")+'</div>';};
E.char.animate=function(el,id,period){
  if(!el||!el.classList||!el.classList.contains("m3"))return oA(el,id,period);
  var T=Math.max(1200,period||2600),on=false,timer=0;
  function tick(){if(!el.isConnected){clearInterval(timer);return;} on=!on; el.classList.toggle("on",on);}
  el.classList.remove("on"); timer=setInterval(tick,T/2);
  return function(){clearInterval(timer);};};
// choix du mannequin : femme / homme (mémorisé sur cet appareil)
E.m3d={has:has,gender:gender,set:function(g){try{localStorage.setItem(KEY,g==="m"?"m":"f");}catch(e){}
  var q=document.querySelectorAll("img.m3i"),i; for(i=0;i<q.length;i++)q[i].src=src(q[i].dataset.id,q[i].dataset.ab);
  var b=document.querySelectorAll("[data-m3]"); for(i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",String(b[i].dataset.m3===gender()));},
  pick:function(){var g=gender();return '<div class="m3-pick" role="group" aria-label="Mannequin"><span>Mannequin</span><button type="button" data-m3="f" aria-pressed="'+(g==="f")+'">Femme</button><button type="button" data-m3="m" aria-pressed="'+(g==="m")+'">Homme</button></div>';}};
document.addEventListener("click",function(ev){var b=ev.target.closest&&ev.target.closest("[data-m3]"); if(b){ev.preventDefault();ev.stopPropagation();E.m3d.set(b.dataset.m3);}},true);
})();
