
let persone = [];
let indice = 0;
let campo = 0;

const navbar = document.getElementById("navbar");
const menu = document.getElementById("menu");
const tema = document.getElementById("tema");
const ventaglio = document.getElementById("ventaglio");
const etichetta = document.getElementById("etichetta");
const valore = document.getElementById("valore");
const dettagli = document.getElementById("dettagli");
const contatore = document.getElementById("contatore");
const btnPrimo = document.getElementById("primo");
const btnIndietro = document.getElementById("indietro");
const btnAvanti = document.getElementById("avanti");
const btnUltimo = document.getElementById("ultimo");
const slider = document.getElementById("numero");
const outputQuante = document.getElementById("quante");
const btnCarica = document.getElementById("carica");
const icone = document.querySelectorAll("#icone button");
const elenco = document.getElementById("elenco");
const galleria = document.getElementById("galleria");
const grafici = document.getElementById("grafici");

const etichette = [
  "Il mio nome è",
  "La mia email è",
  "Sono nato/a il",
  "Il mio indirizzo è",
  "Il mio telefono è",
  "La mia password è"
];

function impostaTema() {
  let temaSalvato = localStorage.getItem("tema");

  if (temaSalvato == "scuro") {
    document.body.classList.add("scuro");
    tema.textContent = "☀︎ Chiaro";
  } else {
    document.body.classList.remove("scuro");
    tema.textContent = "☾ Scuro";
  }
}

impostaTema();

tema.addEventListener("click", function () {
  if (document.body.classList.contains("scuro")) {
    document.body.classList.remove("scuro");
    localStorage.setItem("tema", "chiaro");
    tema.textContent = "☾ Scuro";
  } else {
    document.body.classList.add("scuro");
    localStorage.setItem("tema", "scuro");
    tema.textContent = "☀︎ Chiaro";
  }
});

menu.addEventListener("click", function () {
  if (navbar.classList.contains("aperta")) {
    navbar.classList.remove("aperta");
  } else {
    navbar.classList.add("aperta");
  }
});

function nomeCompleto(p) {
  return p.name.first + " " + p.name.last;
}

function salvaPersone(lista) {
  localStorage.setItem("persone", JSON.stringify(lista));
}

async function leggiPersone() {
  let salvate = localStorage.getItem("persone");

  if (salvate != null) return JSON.parse(salvate);

  let risposta = await axios.get("https://randomuser.me/api/?results=10");
  let lista = risposta.data.results;

  salvaPersone(lista);
  return lista;
}

function leggiCampo(p, numero) {
  switch (numero) {
    case 0:
      return nomeCompleto(p);
    case 1:
      return p.email;
    case 2:
      return new Date(p.dob.date).toLocaleDateString("it-IT");
    case 3:
      return p.location.street.number + " " + p.location.street.name;
    case 4:
      return p.phone;
    case 5:
      return p.login.password;
  }
}

function mostraCampo() {
  if (persone.length == 0) return;

  etichetta.textContent = etichette[campo];
  valore.textContent = leggiCampo(persone[indice], campo);

  for (let i = 0; i < icone.length; i++) {
    if (i == campo) icone[i].classList.add("attiva");
    else icone[i].classList.remove("attiva");
  }
}

function mostraPersona() {
  let p = persone[indice];
  let genere = "Uomo";

  if (p.gender == "female") genere = "Donna";

  mostraCampo();
  aggiornaVentaglio();

  dettagli.innerHTML =
    "<div><dt>Età</dt><dd>" + p.dob.age + " anni</dd></div>" +
    "<div><dt>Genere</dt><dd>" + genere + "</dd></div>" +
    "<div><dt>Città</dt><dd>" + p.location.city + "</dd></div>" +
    "<div><dt>Paese</dt><dd>" + p.location.country + "</dd></div>";

  aggiornaNavigazione();
}

function aggiornaNavigazione() {
  let numero = persone.length;

  if (numero > 0) contatore.textContent = (indice + 1) + " / " + numero;
  else contatore.textContent = "0 / 0";

  if (indice == 0) {
    btnPrimo.disabled = true;
    btnIndietro.disabled = true;
  } else {
    btnPrimo.disabled = false;
    btnIndietro.disabled = false;
  }

  if (indice == numero - 1) {
    btnAvanti.disabled = true;
    btnUltimo.disabled = true;
  } else {
    btnAvanti.disabled = false;
    btnUltimo.disabled = false;
  }
}

let timerUscita;

function vai(nuovo) {
  if (nuovo < 0 || nuovo >= persone.length) return;

  let precedente = indice;
  let direzione = nuovo - precedente;
  let salto = Math.abs(direzione) > 1;

  if (salto) ventaglio.classList.add("salto");
  else if (direzione != 0) {
    clearTimeout(timerUscita);

    for (let card of ventaglio.children) {
      card.classList.remove("in-uscita");
    }

    let posizioneUscita;

    if (direzione > 0) posizioneUscita = precedente - 3;
    else posizioneUscita = precedente + 3;

    let cardUscita = ventaglio.children[posizioneUscita];

    if (cardUscita) {
      cardUscita.classList.add("in-uscita");

      timerUscita = setTimeout(function () {
        cardUscita.classList.remove("in-uscita");
      }, 350);
    }
  }

  indice = nuovo;
  mostraPersona();

  if (salto) {
    setTimeout(function () {
      ventaglio.classList.remove("salto");
    }, 20);
  }
}

function creaUrl() {
  let url = "https://randomuser.me/api/?results=" + slider.value;
  let genere = document.querySelector("input[name='genere']:checked").value;

  if (genere != "") url = url + "&gender=" + genere;

  let nazionalita = document.querySelectorAll("input[name='nat']:checked");
  let codici = [];

  for (let scelta of nazionalita) {
    codici.push(scelta.value);
  }

  if (codici.length > 0) url = url + "&nat=" + codici.join(",");

  return url;
}

async function carica() {
  btnCarica.disabled = true;
  btnCarica.textContent = "Caricamento…";

  try {
    let risposta = await axios.get(creaUrl());

    if (risposta.data.error) {
      etichetta.textContent = "Caricamento non riuscito";
      valore.textContent = risposta.data.error;
    } else {
      persone = risposta.data.results;
      indice = 0;

      creaVentaglio();
      salvaPersone(persone);
      mostraPersona();
    }
  } catch (errore) {
    console.log(errore);
    etichetta.textContent = "Caricamento non riuscito";
    valore.textContent = "Controlla la connessione e riprova";
  }

  btnCarica.disabled = false;
  btnCarica.textContent = "Carica persone";
}

function aggiornaVentaglio() {
  let passo = 120;

  if (window.innerWidth <= 700) passo = 46;

  for (let i = 0; i < ventaglio.children.length; i++) {
    let distanza = i - indice;
    let distanzaVisibile = distanza;

    if (distanzaVisibile > 3) distanzaVisibile = 3;
    if (distanzaVisibile < -3) distanzaVisibile = -3;

    let distanzaAssoluta = Math.abs(distanza);
    let distanzaVisibileAssoluta = Math.abs(distanzaVisibile);
    let card = ventaglio.children[i];

    card.style.transform =
      "translate(" + distanzaVisibile * passo + "px, " +
      distanzaVisibileAssoluta * distanzaVisibileAssoluta * 9 + "px) " +
      "rotate(" + distanzaVisibile * 7 + "deg)";

    card.style.zIndex = 10 - distanzaVisibileAssoluta;

    if (distanzaAssoluta > 3) card.classList.add("fuori");
    else card.classList.remove("fuori");

    if (distanza == 0) card.classList.add("centro");
    else card.classList.remove("centro");
  }
}

function creaVentaglio() {
  ventaglio.innerHTML = "";

  for (let i = 0; i < persone.length; i++) {
    let p = persone[i];

    let card = document.createElement("button");
    let foto = document.createElement("img");
    let nome = document.createElement("span");
    let nazionalita = document.createElement("span");

    card.className = "persona";
    foto.src = p.picture.large;

    nome.className = "nome";
    nome.textContent = p.name.first;
    nazionalita.textContent = p.name.last + ", " + p.nat;

    card.append(foto, nome, nazionalita);

    card.addEventListener("click", function () {
      vai(i);
    });

    ventaglio.append(card);
  }
}

function avviaHome() {
  for (let i = 0; i < icone.length; i++) {
    icone[i].addEventListener("mouseover", function () {
      campo = i;
      mostraCampo();
    });

    icone[i].addEventListener("click", function () {
      campo = i;
      mostraCampo();
    });
  }

  btnPrimo.addEventListener("click", function () {
    vai(0);
  });

  btnIndietro.addEventListener("click", function () {
    vai(indice - 1);
  });

  btnAvanti.addEventListener("click", function () {
    vai(indice + 1);
  });

  btnUltimo.addEventListener("click", function () {
    vai(persone.length - 1);
  });

  document.addEventListener("keydown", function (e) {
    if (e.target.tagName == "INPUT") return;

    if (e.key == "ArrowLeft" || e.key == "ArrowRight") {
      document.activeElement.blur();

      if (e.key == "ArrowLeft") vai(indice - 1);
      else vai(indice + 1);
    }
  });

  slider.addEventListener("input", function () {
    outputQuante.textContent = slider.value;
  });

  btnCarica.addEventListener("click", carica);
  window.addEventListener("resize", aggiornaVentaglio);

  let salvate = localStorage.getItem("persone");

  if (salvate != null) {
    persone = JSON.parse(salvate);
    indice = 0;
    creaVentaglio();
    mostraPersona();
  } else {
    carica();
  }
}

function creaElemento(tag, classe, testo) {
  let elemento = document.createElement(tag);

  if (classe)
    elemento.className = classe;

  if (testo != undefined)
    elemento.textContent = testo;

  return elemento;
}

async function avviaPagina(mostra) {
  try {
    persone = await leggiPersone();
    mostra();
  } catch (errore) {
    console.log(errore);
    document.getElementById("contenuto").textContent = "Caricamento non riuscito";
  }
}

function mostraLista() {
  for (let p of persone) {
    let riga = creaElemento("li");
    let contenitore = creaElemento("div");
    let foto = creaElemento("img");
    let testo = creaElemento("span", "", nomeCompleto(p) + " (" + p.nat + ") - " + p.email);

    foto.src = p.picture.medium;

    contenitore.append(foto, testo);
    riga.append(contenitore);
    elenco.append(riga);
  }
}

function mostraFoto() {
  let donne = document.getElementById("foto-donne");
  let uomini = document.getElementById("foto-uomini");

  for (let p of persone) {
    let scheda = creaElemento("div");
    let foto = creaElemento("img");
    let nome = creaElemento("h4", "", p.name.first);
    let dettagliPersona = creaElemento("span", "", p.dob.age + " anni, " + p.location.country);

    foto.src = p.picture.large;

    scheda.append(foto, nome, dettagliPersona);

    if (p.gender == "female") donne.append(scheda);
    else uomini.append(scheda);
  }

  document.getElementById("n-donne").textContent = donne.children.length;
  document.getElementById("n-uomini").textContent = uomini.children.length;
}

function etaMedia(lista) {
  if (lista.length == 0) return "-";

  let somma = 0;

  for (let i = 0; i < lista.length; i++) {
    somma = somma + lista[i].dob.age;
  }

  return Math.round(somma / lista.length);
}

function mostraStatistiche() {
  let donne = [];
  let uomini = [];
  let nazioni = {};
  let nomiPaesi = {};
  let giovane = persone[0];
  let anziano = persone[0];

  for (let i = 0; i < persone.length; i++) {
    let p = persone[i];

    if (p.gender == "female") donne.push(p);
    else uomini.push(p);

    if (nazioni[p.nat] == undefined) nazioni[p.nat] = 0;

    nazioni[p.nat]++;
    nomiPaesi[p.nat] = p.location.country;

    if (p.dob.age < giovane.dob.age) giovane = p;

    if (p.dob.age > anziano.dob.age) anziano = p;
  }

  let codici = Object.keys(nazioni);

  for (let i = 0; i < codici.length; i++) {
    for (let j = i + 1; j < codici.length; j++) {
      if (nazioni[codici[j]] > nazioni[codici[i]]) {
        let temporaneo = codici[i];
        codici[i] = codici[j];
        codici[j] = temporaneo;
      }
    }
  }

  document.getElementById("s-persone").textContent = persone.length;
  document.getElementById("s-nazioni").textContent = "di " + codici.length + " nazionalità";
  document.getElementById("s-eta").textContent = etaMedia(persone);
  document.getElementById("s-eta-nota").textContent =
    "donne " + etaMedia(donne) + ", uomini " + etaMedia(uomini);

  document.getElementById("s-giovane").textContent = giovane.dob.age;
  document.getElementById("s-giovane-nome").textContent = nomeCompleto(giovane);
  document.getElementById("s-anziano").textContent = anziano.dob.age;
  document.getElementById("s-anziano-nome").textContent = nomeCompleto(anziano);

  let quotaDonne = donne.length / persone.length * 100;

  document.getElementById("barra-donne").style.width = quotaDonne + "%";
  document.getElementById("barra-uomini").style.width = (100 - quotaDonne) + "%";

  for (let elemento of document.querySelectorAll(".n-donne")) {
    elemento.textContent = donne.length + " (" + Math.round(quotaDonne) + "%)";
  }

  for (let elemento of document.querySelectorAll(".n-uomini")) {
    elemento.textContent = uomini.length + " (" + Math.round(100 - quotaDonne) + "%)";
  }

  let primaFascia = Math.floor(giovane.dob.age / 10) * 10;
  let ultimaFascia = Math.floor(anziano.dob.age / 10) * 10;
  let fasce = [];
  let massimo = 0;

  for (let eta = primaFascia; eta <= ultimaFascia; eta = eta + 10) {
    let fascia = {
      nome: eta + "-" + (eta + 9),
      donne: 0,
      uomini: 0
    };

    for (let i = 0; i < persone.length; i++) {
      let p = persone[i];

      if (Math.floor(p.dob.age / 10) * 10 == eta) {
        if (p.gender == "female") fascia.donne++;
        else fascia.uomini++;
      }
    }

    let totale = fascia.donne + fascia.uomini;

    if (totale > massimo) massimo = totale;

    fasce.push(fascia);
  }

  let istogramma = document.getElementById("istogramma");

  for (let i = 0; i < fasce.length; i++) {
    let fascia = fasce[i];

    let colonna = creaElemento("div", "colonna");
    let numero = creaElemento("p", "", fascia.donne + fascia.uomini);
    let pila = creaElemento("div", "pila");
    let barraUomini = creaElemento("div", "male");
    let barraDonne = creaElemento("div", "female");
    let nome = creaElemento("span", "", fascia.nome);

    barraUomini.style.height = (fascia.uomini / massimo * 100) + "%";
    barraDonne.style.height = (fascia.donne / massimo * 100) + "%";

    pila.append(barraUomini, barraDonne);
    colonna.append(numero, pila, nome);
    istogramma.append(colonna);
  }

  let barrePaesi = document.getElementById("barre-paesi");

  for (let i = 0; i < codici.length; i++) {
    let codice = codici[i];

    let riga = creaElemento("div", "riga");
    let paese = creaElemento("span", "", nomiPaesi[codice]);
    let traccia = creaElemento("div", "traccia");
    let barra = creaElemento("div", "barra");
    let numero = creaElemento("p", "", nazioni[codice]);

    barra.style.width = (nazioni[codice] / nazioni[codici[0]] * 100) + "%";

    traccia.append(barra);
    riga.append(paese, traccia, numero);
    barrePaesi.append(riga);
  }
}

if (ventaglio) avviaHome();
if (elenco) avviaPagina(mostraLista);
if (galleria) avviaPagina(mostraFoto);
if (grafici) avviaPagina(mostraStatistiche);
