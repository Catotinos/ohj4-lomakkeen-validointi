let tiedot = document.forms['lisays'];
tiedot.addEventListener('submit', validointi);
var kayttajalabel = document.getElementById("kayttajalabel");
var kayttajaong = document.getElementById("kayttajaong");

var salasanalabel = document.getElementById("salasanalabel");
var salasanaong = document.getElementById("salasanaong");


var nimilabel = document.getElementById("nimilabel");
var nimiong = document.getElementById("nimiong");

var osoitelabel = document.getElementById("osoitelabel");
var osoiteong = document.getElementById("osoiteong");

var maalabel = document.getElementById("maalabel");
var maaong = document.getElementById("maaong");

var postlabel = document.getElementById("postlabel");
var postnrong = document.getElementById("postnrong");

var sahkopostilabel = document.getElementById("sahkopostilabel");
var emailong = document.getElementById("emailong");

var sukupuolilabel = document.getElementById("sukupuolilabel");
var sukuong = document.getElementById("sukuong");

var kielilabel = document.getElementById("kielilabel");
var kieliong = document.getElementById("kieliong");

const erikoismerkit = ["!", "@", "£", "$", "€", "&", "%", "#",]
const numerot = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0",]

function validointi(event) {
  event.preventDefault();
  if(document.getElementById("Kayttaja").value.length < 6){
    kayttajalabel.style.color = "red";
    kayttajalabel.style.textDecoration="underline";
    kayttajaong.innerText = "KayttäjäID täytyy olla 6 merkkiä";
  } else {
    kayttajalabel.style.color = "black";
    kayttajalabel.style.removeProperty("text-decoration");
    kayttajaong.innerText = "";
  }


  var pitka = true;
  var numeroloytyy = false;
  var erikoismerkki = false;
  if(document.getElementById("Salasana").value.length < 6){
    pitka = false
  }
  for (var i = 0; i < erikoismerkit.length; i++) {
    if(document.getElementById("Salasana").value.includes(erikoismerkit[i])!=false){
      erikoismerkki = true;
    }
  }
  for (var i = 0; i < numerot.length; i++) {
    if(document.getElementById("Salasana").value.includes(numerot[i])!=false){
      numeroloytyy = true;
    }
  }
  if(erikoismerkki == false || numeroloytyy == false || pitka == false){
    salasanalabel.style.color = "red";
    salasanalabel.style.textDecoration="underline";
    salasanaong.innerText = "Salasanan täytyy sisältää erikoismerkkejä ja numeroita sekä olla vähintään 6 merkkiä pitkä";
  } else {
    salasanalabel.style.color = "black";
    salasanalabel.style.removeProperty("text-decoration");
    salasanaong.innerText = "";
  }
 

  if(document.getElementById("Nimi").value.length == 0){
    nimilabel.style.color = "red";
    nimilabel.style.textDecoration="underline";
    nimiong.innerText = "Kenttä on tyhjä";
  } else {
    nimilabel.style.color = "black";
    nimilabel.style.removeProperty("text-decoration");
    nimiong.innerText = "";
  }
    
  if(document.getElementById("Osoite").value.length == 0){
    osoitelabel.style.color = "red";
    osoitelabel.style.textDecoration="underline";
    osoiteong.innerText = "Kenttä on tyhjä";
  } else {
    osoitelabel.style.color = "black";
    osoitelabel.style.removeProperty("text-decoration");
    osoiteong.innerText = "";
  }
  if(document.getElementById("Valinta").value == "none"){
    maalabel.style.color = "red";
    maalabel.style.textDecoration="underline";
    maaong.innerText = "Valitse maa";
  } else {
    maalabel.style.color = "black";
    maalabel.style.removeProperty("text-decoration");
    maaong.innerText = "";
  }
  if(document.getElementById("Postinumero").value.length!=5 || isNaN(document.getElementById("Postinumero").value)==true){
    postlabel.style.color = "red";
    postlabel.style.textDecoration="underline";
    postnrong.innerText = "syötä vain 5 numeroa";
  } else {
    postlabel.style.color = "black";
    postlabel.style.removeProperty("text-decoration");
    postnrong.innerText = "";
  }    
  var piste = true;
  var atmerkki = true;
  var pituus = true;
  if(document.getElementById("sahkpost").value.length <0){
    pituus = false
  }
  if(document.getElementById("sahkpost").value.includes("@")!=true){
     atmerkki = false;
    }

  if(document.getElementById("sahkpost").value.includes(".")!=true){
      piste = false;
    }

  if(atmerkki == false || piste == false || pituus == false){
    sahkopostilabel.style.color = "red";
    sahkopostilabel.style.textDecoration="underline";
    emailong.innerText = "syötä sähköposti oikeassa muodossa";
  } else {
    sahkopostilabel.style.color = "black";
    sahkopostilabel.style.removeProperty("text-decoration");
    emailong.innerText = "";
  }

  if(document.querySelector('input[type = radio]:checked') == null){
    sukupuolilabel.style.color = "red";
    sukupuolilabel.style.textDecoration="underline";
    sukuong.innerText = "valitse sukupuoli";
  } else {
    sukupuolilabel.style.color = "black";
    sukupuolilabel.style.removeProperty("text-decoration");
    sukuong.innerText = "";
}
  if(document.querySelector('input[type = checkbox]:checked') == null){
    kielilabel.style.color = "red";
    kielilabel.style.textDecoration="underline";
    kieliong.innerText = "valitse kieli";
  } else {
    kielilabel.style.color = "black";
    kielilabel.style.removeProperty("text-decoration");
    kieliong.innerText = "";
}
}