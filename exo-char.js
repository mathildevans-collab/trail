// Cadenzo · personnage illustré (visage, cheveux, tenue, chaussures) dessiné par-dessus le moteur de poses d’exo.js.
// Même squelette que la silhouette : on réutilise les angles des poses, donc tous les exercices existants marchent.
(function(root){
"use strict";
var E=root.EXO; if(!E)return;
var G=E.G, LEN=E.LEN;
function rnd(n){return Math.round(n*10)/10;}
function V(p,q){var dx=q[0]-p[0],dy=q[1]-p[1],d=Math.sqrt(dx*dx+dy*dy)||1;return [dx/d,dy/d,d];}
function at(p,v,s){return [p[0]+v[0]*s,p[1]+v[1]*s];}
function xy(p){return rnd(p[0])+" "+rnd(p[1]);}
// palette : variables CSS avec valeurs de secours
var HX=' class="hl" stroke="var(--card,#fff)" stroke-width=".9" stroke-linejoin="round"', HS=' stroke="var(--card,#fff)" stroke-width=".9"';
var C={skin:"var(--ch-skin,#e8bc9b)",skin2:"var(--ch-skin2,#c99b7c)",hair:"var(--ch-hair,#3a2a25)",
  top:"var(--ch-top,#2f5d46)",top2:"var(--ch-top2,#234536)",sh:"var(--ch-sh,#27312c)",sh2:"var(--ch-sh2,#1a211e)",
  shoe:"var(--ch-shoe,#f4efe5)",shoe2:"var(--ch-shoe2,#d9d2c4)",sole:"var(--acc,#ff4b1f)",band:"var(--acc,#ff4b1f)",hl:"var(--acc,#ff4b1f)",chip:"var(--acc-btn,#d63a0c)"};
// capsule effilée de p à q (largeurs w1 puis w2)
function cap(p,q,w1,w2,fill,ex){
  var v=V(p,q), nx=-v[1], ny=v[0], r1=w1/2, r2=w2/2;
  var a=[p[0]+nx*r1,p[1]+ny*r1], b=[q[0]+nx*r2,q[1]+ny*r2], c=[q[0]-nx*r2,q[1]-ny*r2], d=[p[0]-nx*r1,p[1]-ny*r1];
  return '<path d="M'+xy(a)+'L'+xy(b)+'A'+rnd(r2)+' '+rnd(r2)+' 0 0 0 '+xy(c)+'L'+xy(d)+'A'+rnd(r1)+' '+rnd(r1)+' 0 0 0 '+xy(a)+'Z" fill="'+fill+'"'+(ex||'')+'/>';
}
// courbe fermée lisse passant près des points
function smooth(pts,fill,ex){
  var n=pts.length, d='', m=[]; for(var i=0;i<n;i++){var a=pts[i],b=pts[(i+1)%n]; m.push([(a[0]+b[0])/2,(a[1]+b[1])/2]);}
  d='M'+xy(m[n-1]); for(i=0;i<n;i++)d+='Q'+xy(pts[i])+' '+xy(m[i]); return '<path d="'+d+'Z" fill="'+fill+'"'+(ex||'')+'/>';
}
// profil du tronc : décalage vers l’avant (+) et vers l’arrière (−) à chaque hauteur (0 = bassin, 1 = épaule)
var TOR=[[0,3.9,5.3],[.16,3.7,5.0],[.42,3.3,3.5],[.7,4.9,3.9],[1,3.5,3.7]];
function torsoShape(o,t0,t1,fill,ex){
  var v=V(o.hip,o.sh), n=[-v[1],v[0]], L=v[2];
  // bords exacts
  function edge(u){var pa=TOR[0],pb=TOR[TOR.length-1],i; for(i=0;i<TOR.length-1;i++)if(u<=TOR[i+1][0]){pa=TOR[i];pb=TOR[i+1];break;} var k=(u-pa[0])/((pb[0]-pa[0])||1); return [pa[1]+(pb[1]-pa[1])*k,pa[2]+(pb[2]-pa[2])*k,at(o.hip,v,L*u)];}
  var e0=edge(t0), e1=edge(t1);
  var fr=[at(e0[2],n,e0[0])], bk=[at(e0[2],n,-e0[1])];
  TOR.forEach(function(r){if(r[0]>t0+1e-6&&r[0]<t1-1e-6){var c=at(o.hip,v,L*r[0]); fr.push(at(c,n,r[1])); bk.push(at(c,n,-r[2]));}});
  fr.push(at(e1[2],n,e1[0])); bk.push(at(e1[2],n,-e1[1]));
  return smooth(fr.concat(bk.reverse()),fill,ex);
}
function arrow(a){
  var x1=a[0],y1=a[1],x2=a[2],y2=a[3],c=a[4]||0, mx=(x1+x2)/2, my=(y1+y2)/2, dx=x2-x1, dy=y2-y1, d=Math.sqrt(dx*dx+dy*dy)||1, cx=mx-dy/d*c, cy=my+dx/d*c;
  var tx=x2-cx, ty=y2-cy, tl=Math.sqrt(tx*tx+ty*ty)||1; tx/=tl; ty/=tl; var hx=x2-tx*4.2, hy=y2-ty*4.2;
  return '<g class="arw"><path d="M'+rnd(x1)+' '+rnd(y1)+'Q'+rnd(cx)+' '+rnd(cy)+' '+rnd(hx)+' '+rnd(hy)+'" fill="none" stroke="'+C.hl+'" stroke-width="1.5" stroke-linecap="round"/>'+
    '<path d="M'+rnd(x2)+' '+rnd(y2)+'L'+rnd(hx-ty*2.3)+' '+rnd(hy+tx*2.3)+'L'+rnd(hx+ty*2.3)+' '+rnd(hy-tx*2.3)+'Z" fill="'+C.hl+'"/></g>';
}
// jambe : cuisse (peau + short), mollet, chaussure
function leg(o,k,far){
  var hip=o.hip, k1=o[k+"1"], k2=o[k+"2"], k3=o[k+"3"], s=far?C.skin2:C.skin, sh=far?C.sh2:C.sh, g='';
  g+=cap(hip,k1,7.4,5.6,s)+cap(k1,k2,5.4,3.3,s);                        // cuisse, mollet (peau)
  g+=cap(hip,at(hip,V(hip,k1),V(hip,k1)[2]*.62),8.3,7.2,sh);              // short
  var f=V(k2,k3), heel=at(k2,f,-1.6), toe=at(k2,f,LEN.ft+1.9), nx=-f[1], ny=f[0]; if(ny<0){nx=-nx;ny=-ny;}
  g+=cap(heel,toe,5.3,3.9,far?C.shoe2:C.shoe);                            // chaussure
  g+='<path d="M'+xy([heel[0]+nx*2.4,heel[1]+ny*2.4])+'L'+xy([toe[0]+nx*1.8,toe[1]+ny*1.8])+'" stroke="'+C.sole+'" stroke-width="1.5" stroke-linecap="round" fill="none"'+(far?' opacity=".8"':'')+'/>';
  return g;
}
function arm(o,k,far){
  var sh=o.sh, a1=o[k+"1"], a2=o[k+"2"], s=far?C.skin2:C.skin, t=far?C.top2:C.top, g='';
  g+=cap(sh,a1,4.6,3.7,s)+cap(a1,a2,3.5,2.6,s);
  g+=cap(sh,at(sh,V(sh,a1),V(sh,a1)[2]*.5),5.5,4.9,t);                    // manche courte
  var v=V(a1,a2); g+='<circle cx="'+rnd(a2[0]+v[0]*1.1)+'" cy="'+rnd(a2[1]+v[1]*1.1)+'" r="2.2" fill="'+s+'"/>'; // main
  return g;
}
function head(o,P){
  var hd=P.hd==null?(P.t==null?180:P.t):P.hd, rot=rnd(180-hd), g='';
  g+=cap(o.sh,o.head,3.4,3.1,C.skin);                                     // cou
  g+='<g transform="translate('+xy(o.head)+') rotate('+rot+')">';
  g+='<path d="M-3.6 -1C-8.6 -1.5 -10.4 3.6 -8.6 8.4C-7.4 11 -5.6 9.8 -5.6 7.2C-5.2 4.4 -4 2.4 -3.6 -1Z" fill="'+C.hair+'"/>'; // queue de cheval
  g+='<circle r="5.5" fill="'+C.skin+'"/>';                                                  // tête
  g+='<path d="M3.9 -3.8C2 -6.2 -1.6 -6.6 -4 -5.2C-6.2 -3.8 -6.2 0.2 -5.4 2.6C-4.4 0.8 -3.2 -0.2 -1.6 -1.6C0.6 -2.4 2.6 -2.8 3.9 -3.8Z" fill="'+C.hair+'"/>'; // cheveux
  g+='<path d="M-4.9 -2.6C-1.6 -3.6 2.2 -3.6 5.1 -2.4" stroke="'+C.band+'" stroke-width="1.4" stroke-linecap="round" fill="none"/>'; // bandeau
  g+='<ellipse cx="2.5" cy=".2" rx=".62" ry=".78" fill="'+C.hair+'"/>';                       // œil
  g+='<path d="M1.4 -1.5Q2.6 -2.1 3.7 -1.5" stroke="'+C.hair+'" stroke-width=".5" fill="none" stroke-linecap="round"/>'; // sourcil
  g+='<path d="M5.3 .6L6.3 2L5 2.3" fill="'+C.skin+'" stroke="'+C.skin2+'" stroke-width=".35" stroke-linejoin="round"/>';  // nez
  g+='<path d="M3 3.2Q4 3.7 4.9 3.2" stroke="#b5503f" stroke-width=".55" fill="none" stroke-linecap="round"/>';          // bouche
  g+='<path d="M-0.6 .8C-1.4 .6 -1.8 1.4 -1.5 2.2C-1.2 2.8 -.4 2.6 -.2 2" fill="'+C.skin2+'"/>';                         // oreille
  return g+'</g>';
}
// zones musculaires allumées
function glow(o,P,hot){
  var g='', on=function(k){return hot.indexOf(k)>=0;}, a='fill="'+C.hl+'" class="hl"';
  if(on("thighF"))g+=cap(o.hip,o.m1,7.2,5.8,C.hl,HX);
  if(on("shinF"))g+=cap(o.m1,o.m2,5.2,3.4,C.hl,HX);
  if(on("armF"))g+=cap(o.sh,o.b1,4.4,3.6,C.hl,HX)+cap(o.b1,o.b2,3.4,2.6,C.hl,HX);
  if(on("torso"))g+=torsoShape(o,.12,.95,C.hl,HX);
  if(on("back")){var v=V(o.hip,o.sh),n=[-v[1],v[0]]; g+='<path d="M'+xy(at(at(o.hip,v,v[2]*.1),n,-4.6))+'L'+xy(at(at(o.hip,v,v[2]*.9),n,-4.4))+'" stroke="'+C.hl+'" stroke-width="3.2" stroke-linecap="round" class="hl" fill="none"/>';}
  if(on("thigh"))g+=cap(o.hip,o.l1,7.2,5.8,C.hl,HX);
  if(on("shin"))g+=cap(o.l1,o.l2,5.2,3.4,C.hl,HX);
  if(on("arm"))g+=cap(o.sh,o.a1,4.4,3.6,C.hl,HX)+cap(o.a1,o.a2,3.4,2.6,C.hl,HX);
  if(on("glute")){var vv=V(o.hip,o.sh); g+='<circle cx="'+rnd(o.hip[0]+vv[1]*3.4)+'" cy="'+rnd(o.hip[1]-vv[0]*3.4)+'" r="5.3" '+a+'/>';}
  if(on("neck"))g+=cap(o.sh,o.head,3.8,3.5,C.hl,HX);
  if(on("chest")){var vc=V(o.hip,o.sh); g+=torsoShape(o,.6,.97,C.hl,HX);}
  if(on("foot"))g+=cap(o.l2,o.l3,3.6,3.2,C.hl,HX);
  if(on("knee"))g+='<circle cx="'+rnd(o.l1[0])+'" cy="'+rnd(o.l1[1])+'" r="3.5" fill="none" stroke="'+C.hl+'" stroke-width="1.7" class="hl"'+HS+'/>';
  if(on("ankle"))g+='<circle cx="'+rnd(o.l2[0])+'" cy="'+rnd(o.l2[1])+'" r="3.5" fill="none" stroke="'+C.hl+'" stroke-width="1.7" class="hl"'+HS+'/>';
  return g;
}
var LAB={thigh:"Quadriceps",thighF:"Quadriceps",glute:"Fessiers",torso:"Abdominaux",back:"Dos",arm:"Bras",armF:"Bras",shin:"Mollets",shinF:"Mollets",knee:"Genou",ankle:"Cheville",neck:"Cou",chest:"Pectoraux",foot:"Pied"};
function anchor(o,k){
  var m=function(a,b,u){return [a[0]+(b[0]-a[0])*(u==null?.5:u),a[1]+(b[1]-a[1])*(u==null?.5:u)];};
  if(k==="thigh")return m(o.hip,o.l1,.55); if(k==="thighF")return m(o.hip,o.m1,.55); if(k==="shin")return m(o.l1,o.l2); if(k==="shinF")return m(o.m1,o.m2);
  if(k==="arm")return m(o.sh,o.a2,.5); if(k==="armF")return m(o.sh,o.b2,.5); if(k==="torso"||k==="back")return m(o.hip,o.sh,.5); if(k==="knee")return o.l1; if(k==="ankle")return o.l2; if(k==="foot")return m(o.l2,o.l3,.6); if(k==="neck")return m(o.sh,o.head,.5); if(k==="chest"){var vv2=V(o.hip,o.sh); return m(o.hip,o.sh,.78);}
  if(k==="glute"){var v=V(o.hip,o.sh); return [o.hip[0]+v[1]*3.4,o.hip[1]-v[0]*3.4];} return o.hip;
}
function callouts(o,P,id){
  var hot=P.hot||[], lab=(id&&E.EX[id]&&E.EX[id].zl)||{}, seen={}, g='', used=[], k, i;
  for(i=0;i<hot.length;i++){k=hot[i]; var t=lab[k]!=null?lab[k]:LAB[k]; if(!t||seen[t])continue; seen[t]=1;
    var a=anchor(o,k), w=t.length*2.35+6, hz=Math.abs(o.sh[0]-o.hip[0])>Math.abs(o.sh[1]-o.hip[1]), cx, cy, ex, ey;
    if(hz){cx=Math.min(108-w,Math.max(9,a[0]-w/2)); cy=Math.max(3,a[1]-15); ex=a[0]; ey=cy+6.4;}
    else if(a[0]<o.hip[0]+1){cx=Math.max(9,a[0]-w-18); cy=Math.max(3,a[1]-3.2); ex=cx+w; ey=cy+3.2;}
    else {cx=Math.min(108-w,a[0]+18); cy=Math.max(3,a[1]-3.2); ex=cx; ey=cy+3.2;}
    for(var n=0;n<6;n++){var hit=false; for(var j=0;j<used.length;j++){var u=used[j]; if(cx<u[0]+u[2]+1&&cx+w+1>u[0]&&Math.abs(cy-u[1])<7.6){cy=u[1]-8>=3?u[1]-8:u[1]+8; hit=true;}} if(!hit)break;}
    used.push([cx,cy,w]);
    g+='<g class="zl"><path d="M'+xy([ex,ey])+'L'+xy(a)+'" stroke="'+C.chip+'" stroke-width=".9" stroke-linecap="round" fill="none"/><circle cx="'+rnd(a[0])+'" cy="'+rnd(a[1])+'" r="1.5" fill="var(--card,#fff)" stroke="'+C.chip+'" stroke-width=".9"/>'+
      '<rect x="'+rnd(cx)+'" y="'+rnd(cy)+'" width="'+rnd(w)+'" height="6.4" rx="3.2" fill="'+C.chip+'"/><text x="'+rnd(cx+w/2)+'" y="'+rnd(cy+4.5)+'" text-anchor="middle" font-size="3.9" font-weight="700" fill="#fff" style="fill:#fff;font-size:3.9px" font-family="inherit">'+t+'</text></g>';}
  return g;
}
function pose(P,cls,id,nolab){
  var o=E.solve(P), hot=P.hot||[], g='<g class="'+(cls||"s")+'">';
  (P.props||[]).forEach(function(p){ if(E.PROPS&&E.PROPS[p[0]])g+=E.PROPS[p[0]].apply(null,p.slice(1)); });
  g+='<ellipse cx="'+rnd(o.hip[0])+'" cy="'+(G+.4)+'" rx="17" ry="1.7" fill="currentColor" opacity=".07"/>';
  g+=arm(o,"b",true)+leg(o,"m",true);
  g+=torsoShape(o,0,1,C.top);
  g+=torsoShape(o,0,.2,C.sh);                                              // ceinture du short
  g+=head(o,P);
  g+=leg(o,"l",false)+arm(o,"a",false);
  var gl=glow(o,P,hot); g+='<g opacity=".55" style="filter:blur(1.6px)">'+gl.replace(/ class="hl"/g,'')+'</g>'+gl; if(!nolab)g+=callouts(o,P,id);
  (P.ar||[]).forEach(function(a){g+=arrow(a);});
  return g+'</g>';
}
// figure animée, même principe que EXO.animate
function ease(x){return x<=0?0:x>=1?1:(1-Math.cos(Math.PI*x))/2;}
function phaseU(ph,hold){var h=hold||.12,m=(1-2*h)/2; if(ph<h)return 0; if(ph<h+m)return ease((ph-h)/m); if(ph<2*h+m)return 1; return 1-ease((ph-2*h-m)/m);}
function floorLine(){return '<path d="M-60 '+G+'H220" stroke="var(--line,#ccc)" stroke-width="2" stroke-linecap="round"/>';}

// cadrage serré sur le personnage : on mesure les deux poses (départ + arrivée) dans un SVG caché
var VBC={};
function fitVB(id,nolab){
  var k=id+(nolab?"t":""), e=E.EX[id]; if(VBC[k])return VBC[k]; var d="8 -2 100 90";
  if(!e||typeof document==="undefined"||!document.body)return d;
  try{
    var NS="http://www.w3.org/2000/svg", sv=document.createElementNS(NS,"svg"); sv.setAttribute("width","400"); sv.setAttribute("height","360"); sv.setAttribute("viewBox","-60 -40 240 160");
    sv.style.cssText="position:absolute;left:-9999px;top:0;visibility:hidden"; sv.innerHTML="<g>"+pose(e.A,"s",id,nolab)+(e.B?pose(e.B,"s",id,nolab):"")+"</g>"; document.body.appendChild(sv);
    var b=sv.firstChild.getBBox(); document.body.removeChild(sv);
    if(!(b.width>5&&b.height>5))return d;
    var pad=nolab?3:4, x0=b.x-pad, y0=b.y-pad, x1=b.x+b.width+pad, y1=Math.max(b.y+b.height+pad,G+3), w=x1-x0, h=y1-y0, ar=w/h, lo=1.3, hi=1.9;
    if(ar<lo){var nw=h*lo; x0-=(nw-w)/2; w=nw;} else if(ar>hi){var nh=w/hi; y0-=(nh-h)/2; h=nh;}
    return VBC[k]=rnd(x0)+" "+rnd(y0)+" "+rnd(w)+" "+rnd(h);
  }catch(err){return d;}
}
function one(id,still){var e=E.EX[id]; if(!e)return ''; if(still)return '<svg viewBox="'+fitVB(id)+'" class="wfig chf" role="img" aria-label="'+String(e.n).replace(/"/g,"")+'" preserveAspectRatio="xMidYMid meet">'+floorLine()+pose(e.B||e.A,'s',id)+'</svg>'; return '<svg viewBox="'+fitVB(id)+'" class="wfig dyn chf" role="img" aria-label="'+String(e.n).replace(/"/g,"")+'" data-fig="'+id+'" preserveAspectRatio="xMidYMid meet">'+floorLine()+'<g class="dyn"></g></svg>';}
function thumb(id){var e=E.EX[id]; if(!e)return ''; return '<svg viewBox="'+fitVB(id,true)+'" class="wfig chf" aria-hidden="true" preserveAspectRatio="xMidYMid meet">'+floorLine()+pose(e.B||e.A,'s',id,true)+'</svg>';}
function animate(svg,id,period){
  var e=E.EX[id]; if(!svg||!e)return function(){}; var host=svg.querySelector("g.dyn"); if(!host)return function(){};
  if(!e.B){host.innerHTML=pose(e.A,"s",id); return function(){};}
  var ra=E.resolve(e.A), rb=E.resolve(e.B), alive=true, raf=0, t0=0, last=0, T=period||e.T||2600;
  var HOT=(rb.hot&&rb.hot.length)?rb.hot:ra.hot; function draw(u){var P=E.mix(ra,rb,u); P.hot=HOT; host.innerHTML=pose(P,"s",id);}
  function frame(ts){ if(!alive||!svg.isConnected){alive=false;return;} if(!t0)t0=ts; if(ts-last>=33){last=ts; draw(phaseU(((ts-t0)%T)/T,e.hold));} raf=requestAnimationFrame(frame); }
  draw(0); raf=requestAnimationFrame(frame);
  return function(){alive=false; if(raf)cancelAnimationFrame(raf);};
}

// noms des muscles affichés sur le dessin, par exercice (touche de zone → étiquette ; "" = pas d’étiquette)
var ZL={squat:{thigh:"Quadriceps",glute:"Fessiers"},lunge:{thigh:"Quadriceps",glute:"Fessiers"},lungefwd:{thigh:"Quadriceps",glute:"Fessiers"},bridge:{glute:"Fessiers",thigh:"Ischios"},bridge1:{glute:"Fessiers",thigh:"Ischios"},
 hamslide:{thigh:"Ischios"},plank:{torso:"Abdominaux"},plankTap:{torso:"Abdominaux"},climber:{thigh:"Fléchisseurs de hanche"},sideplank:{torso:"Obliques"},sideplankleg:{torso:"Obliques",thighF:"Fessier moyen"},
 wallsit:{thigh:"Quadriceps"},sidelunge:{thigh:"Quadriceps",glute:"Fessiers"},birddog:{back:"Dos, lombaires"},stepup:{thigh:"Quadriceps",glute:"Fessiers"},downstep:{thigh:"Quadriceps",glute:"Fessiers"},
 bulgarian:{thigh:"Quadriceps",glute:"Fessiers"},jumpsquat:{thigh:"Quadriceps",glute:"Fessiers",shin:"Mollets"},jumplunge:{thigh:"Quadriceps",glute:"Fessiers"},pushup:{arm:"Pectoraux, triceps"},
 pistol:{thigh:"Quadriceps",glute:"Fessiers"},calfstep:{shin:"Mollets"},skater:{thigh:"Fessier moyen"},rdl1:{glute:"Fessiers",thigh:"Ischios",back:"Dos"},deadbug:{torso:"Abdominaux profonds"},
 pogo:{shin:"Mollets, Achille",foot:"Pieds"},tibraise:{shin:"Tibial",foot:"Pieds"},kneedrive:{thigh:"Fléchisseurs de hanche"},lungeknee:{thigh:"Quadriceps",glute:"Fessiers"},hipabd:{glute:"Fessier moyen"},
 balancepad:{ankle:"Cheville",shin:"Mollets"},hipflex:{thighF:"Fléchisseurs de hanche",glute:"Fessiers"},worldlunge:{torso:"Dos · obliques",armF:"Épaule"},legswing:{thigh:"Ischios"},legswingL:{thighF:"Adducteurs"},
 adduct:{thighF:"Adducteurs"},ankleknee:{ankle:"Cheville",shin:"Mollet"},anklecircle:{foot:"",ankle:"Cheville"},heelwalk:{shin:"Tibial"},balance:{ankle:"Cheville",shin:"Mollets"},quadstretch:{thigh:"Quadriceps"},
 deepsquat:{ankle:"Chevilles",thigh:"Hanches"},calfwall:{shin:"Mollets",thigh:""},calfbent:{shin:"Soléaire",knee:"Genou"},downdog:{thigh:"Ischios",shin:"Mollets"},hamstep:{thigh:"Ischios"},hamsupine:{thigh:"Ischios"},
 hinge:{thigh:"Ischios",back:"Dos"},catcow:{torso:"Colonne"},pelvictilt:{torso:"Bas du dos"},kneechest:{thigh:"Bas du dos"},childpose:{back:"Dos, épaules"},sphinx:{torso:"Abdominaux, lombaires"},openbook:{torso:"Dos thoracique"},
 superman:{back:"Lombaires",glute:"Fessiers"},rowbag:{back:"Dos",arm:"Biceps"},prow:{back:"Dos, omoplates",arm:""},proney:{back:"Haut du dos",arm:""},swim:{back:"Lombaires",glute:"Fessiers"},wallangel:{back:"Haut du dos",arm:"Épaules"},chintuck:{neck:"Cou profond"},doorpec:{chest:"Pectoraux",arm:""},donkey:{glute:"Fessiers",thighF:""},
 footroll:{foot:"Voûte plantaire"},shortfoot:{foot:"Voûte plantaire"},toewalk:{shin:"Mollets",foot:"Pieds"}};
Object.keys(ZL).forEach(function(id){if(E.EX[id])E.EX[id].zl=ZL[id];});
// deux étapes côte à côte (fiche technique)
function pair(id){
  var e=E.EX[id]; if(!e)return ''; var nm=String(e.n).replace(/"/g,'');
  function step(n,t,P){var vb=fitVB(id); return '<figure class="xs"><figcaption><b>'+n+'</b><span>'+t+'</span></figcaption><svg viewBox="'+vb+'" class="wfig chf" role="img" aria-label="'+nm+' : étape '+n+'" preserveAspectRatio="xMidYMid meet">'+floorLine()+pose(P,'s',id)+'</svg></figure>';}
  if(!e.B)return '<div class="xp">'+step(1,e.l1||'Position tenue',e.A)+'</div>';
  return '<div class="xp">'+step(1,e.l1||'Départ',e.A)+step(2,e.l2||'Mouvement',e.B)+'</div>';}
E.char={pair:pair,pose:pose,one:one,thumb:thumb,animate:animate};
})(typeof window!=="undefined"?window:globalThis);
