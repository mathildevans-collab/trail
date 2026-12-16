// Cadenzo · exercices ajoutés : pieds, dos, posture, fessiers.
(function(){
var A=EXO.add;
A("shortfoot",{n:"Petit pied (voûte)",l1:"Pied à plat",l2:"Voûte levée",
 A:{x:58,H:"auto",anc:["l2",58],t:180,a:[0,0],b:[0,0],l:[0,0,90],m:[0,0,90],hot:["foot"]},
 B:{x:58,H:"auto",anc:["l2",58],t:180,a:[0,0],b:[0,0],l:[0,0,90],m:[0,0,90],hot:["foot"],ar:[[50,64,56,64,2]]}});
A("footroll",{n:"Balle sous le pied",l1:"Balle sous l’avant-pied",l2:"Pied tiré vers l’arrière",
 A:{anc:["hip",48],H:21.5,t:172,hd:172,a:[10,60],b:[10,60],l:[90,6,90],m:[90,6,90],props:[["couch",40,26],["ball",67,3.4]],hot:["foot"],ar:[[73,66,69,66,0]]},
 B:{anc:["hip",48],H:21.5,t:172,hd:172,a:[10,60],b:[10,60],l:[90,-6,90],m:[90,-6,90],props:[["couch",40,26],["ball",62,3.4]],hot:["foot"],ar:[[73,66,69,66,0]]}});
A("toewalk",{n:"Marche sur la pointe des pieds",l1:"Talons au sol",l2:"Sur la pointe",
 A:{x:58,H:"auto",anc:["l2",58],t:180,a:[0,0],b:[0,0],l:[0,0,90],m:[0,0,90]},
 B:{x:58,H:"auto",anc:["l2",58],t:180,a:[0,0],b:[0,0],l:[0,0,18],m:[0,0,18],hot:["shin","foot"],ar:[[34,46,34,30,0]]}});
A("superman",{n:"Superman (extension dorsale)",l1:"Allongée sur le ventre",l2:"Poitrine et jambes levées",
 A:{x:50,H:3,t:92,hd:94,a:[90,90],b:[90,90],l:[-88,-88,-90],m:[-88,-88,-90]},
 B:{x:50,H:6,sp:[96,124],hd:128,a:[122,125],b:[122,125],l:[-106,-106,-108],m:[-106,-106,-108],hot:["back","glute"],ar:[[34,46,34,34,0]]}});
A("prow",{n:"Rowing allongé, coudes en W",l1:"Allongée sur le ventre, bras devant",l2:"Coudes tirés vers les hanches",
 A:{x:50,H:3,t:92,hd:94,a:[90,90],b:[90,90],l:[-88,-88,-90],m:[-88,-88,-90]},
 B:{x:50,H:6,sp:[100,134],hd:136,a:[-110,-30],b:[-110,-30],l:[-88,-88,-90],m:[-88,-88,-90],hot:["back","arm"],ar:[[34,46,34,36,0]]}});
A("proney",{n:"Y allongé",l1:"Allongée sur le ventre, bras en Y",l2:"Bras et poitrine levés",
 A:{x:50,H:3,t:92,hd:94,a:[90,90],b:[90,90],l:[-88,-88,-90],m:[-88,-88,-90]},
 B:{x:50,H:6,sp:[100,134],hd:136,a:[126,128],b:[126,128],l:[-88,-88,-90],m:[-88,-88,-90],hot:["back","arm"],ar:[[34,46,34,34,0]]}});
A("swim",{n:"Nageur",l1:"Bras droit et jambe gauche levés",l2:"On alterne",
 A:{x:50,H:5,sp:[96,124],hd:128,a:[122,125],b:[90,90],l:[-88,-88,-90],m:[-106,-106,-108],hot:["back","glute"],ar:[[34,46,34,34,0]]},
 B:{x:50,H:5,sp:[96,124],hd:128,a:[90,90],b:[122,125],l:[-106,-106,-108],m:[-88,-88,-90],hot:["back","glute"],ar:[[34,46,34,34,0]]}});
A("rowbag",{n:"Rowing penché, sac à dos",l1:"Buste penché, bras tendus",l2:"Coudes tirés en arrière",
 A:{anc:["l2",58],H:"auto",t:128,hd:140,a:[0,0],b:[0,0],l:[16,-14,90],m:[16,-14,90],props:[["bag",70,36]]},
 B:{anc:["l2",58],H:"auto",t:128,hd:140,a:[-100,-8],b:[-100,-8],l:[16,-14,90],m:[16,-14,90],hot:["back","arm"],props:[["bag",70,36]],ar:[[44,40,34,36,0]]}});
A("wallangel",{n:"Ange au mur",l1:"Dos au mur, bras le long du corps",l2:"Bras levés contre le mur",
 A:{x:52,H:"auto",anc:["l2",54],t:180,a:[8,30],b:[8,30],l:[0,0,90],m:[0,0,90],props:[["wall",44]]},
 B:{x:52,H:"auto",anc:["l2",54],t:180,a:[170,176],b:[170,176],l:[0,0,90],m:[0,0,90],props:[["wall",44]],hot:["back","arm"],ar:[[62,24,62,10,0]]}});
A("chintuck",{n:"Menton rentré, dos au mur",l1:"Tête en avant",l2:"Menton rentré, nuque longue",
 A:{x:52,H:"auto",anc:["l2",54],t:180,hd:152,a:[0,0],b:[0,0],l:[0,0,90],m:[0,0,90],props:[["wall",44]]},
 B:{x:52,H:"auto",anc:["l2",54],t:180,hd:182,a:[0,0],b:[0,0],l:[0,0,90],m:[0,0,90],props:[["wall",44]],hot:["neck"],ar:[[66,18,56,18,0]]}});
A("doorpec",{n:"Pectoraux dans l’encadrement",l1:"Avant-bras contre le cadre",l2:"Buste ouvert vers l’avant",
 A:{x:56,H:"auto",anc:["l2",56],t:178,a:[88,178],b:[88,178],l:[0,0,90],m:[0,0,90],props:[["wall",71]]},
 B:{x:50,H:"auto",anc:["l2",56],t:160,hd:166,a:[88,178],b:[88,178],l:[0,0,90],m:[0,0,90],props:[["wall",71]],hot:["chest","arm"],ar:[[62,52,66,52,0]]}});
A("donkey",{n:"Extension de jambe à quatre pattes",l1:"Quatre pattes",l2:"Talon vers le plafond",
 A:{x:44,H:17.5,t:90,hd:95,a:[0,0],b:[0,0],l:[0,-90,-90],m:[0,-90,-90]},
 B:{x:44,H:17.5,t:90,hd:95,a:[0,0],b:[0,0],l:[0,-90,-90],m:[-100,-178,-90],hot:["glute","thighF"],ar:[[22,40,22,28,0]]}});
})();
