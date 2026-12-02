/* EDIT THIS FILE: family name, developer info and member details. */
const FAMILY={
  name:"Gatera Family",
  tagline:"Together in love, faith and laughter",
  email:"jibuespoir822@gmail.com",phone:"+256 794 157 840",
  address:"DRC, NORTH KIVU, GOMA",
  hero:"images/family.jpg"
};
const DEVELOPER={name:"JIBU ESPOIR",role:"Web Developer",email:"jibuespoir822@gmail.com",phone:"+256 700 000 001",year:new Date().getFullYear()};
const M=(id,name,role,age,born,work,hobby,fav,bio)=>({id,name,role,age,born,work,hobby,fav,bio,
  photo:`images/members/${id}.jpg`,gallery:[1,2,3,4,5].map(n=>`images/gallery/${id}-${n}.jpg`)});
const MEMBERS=[
  M("daddy","Mr. BADACHOKA KATERA","Father (Head of the Family)",50,"12 March 1976","Businessman","Reading and farming","Roast chicken","The head of our family. He leads with wisdom and works hard for everyone at home."),
  M("child1","JOSEPH","Eldest child",23,"2 May 2003","Network engeneering","Drawing","meat","Joseph is the eldest and a role model to all her brothers and sisters."),
  M("child2","PATRICK","Second child",22,"9 MARCH 2004","Software Engineer","movies","Rice and beans","patrick loves building things and keeping the home running."),
  M("child3","JIBU","Third child",21,"10 JUNE 2005","Teacher","playing to piano","potetos and beans","JIBU is a leader, kind and loves to LEAD."),
  M("child4","SANDRINE","Fourth child",20,"21 Jun 2006","singing","Basketball","Pilau","Joseph studies hard and loves sports."),
  M("child5","ERICK","Fifth child",19,"3 Nov 2007","student finalist","Drawing","Posho and fish","Erick is creative and always sketching."),
  M("child6","USHINDI","Sixth child",17,"30 Apr 2008","Student","singing","Pizza","ushindi is curious about preparing food."),
  M("child7","UWASSE","Seventh child",15,"17 Sep 2011","Student","Singig","Samosas","Esther brings energy to every family event."),
  M("child8","JOYEUSE","Eighth child",9,"8 Feb 2017","Student","Swimming","Chips and chicken","joyeuse is cheerful and loves the water."),
  M("child9","KEFA","Ninth child",7,"25 Jul 2019","Student","Writing stories","Cake","kefa always has a new story to tell."),
  M("child10","MECHACK","Tenth child",5,"11 Dec 2022","Student","Cycling","Ice cream","mechack is playful and full of questions."),
  M("child11","QUEEN","Youngest child",4,"5 Mar 2023","Student","Colouring","Fruit salad","queen is the baby of the family and everyone's favourite.")
];