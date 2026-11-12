// ----------------------------------------------------------------------------------------------------
// MENI ZA MOBILNI (dugme sa tri crte)

function otvoriMeni() {
	document.getElementById("nav").classList.toggle("otvoren");
}

function zatvoriMeni() {
	document.getElementById("nav").classList.remove("otvoren");
}

// ----------------------------------------------------------------------------------------------------
// HEADER dobija pozadinu kada se skroluje

window.addEventListener("scroll", function () {
	var header = document.querySelector(".header");
	if (window.scrollY > 40) {
		header.classList.add("skrolovano");
	} else {
		header.classList.remove("skrolovano");
	}
});

// ----------------------------------------------------------------------------------------------------
// EFEKAT KUCANJA u banneru — smenjuju se uloge iz niza

var uloge = ["Web developer", "Diplomirani inženjer IT", "Full-stack: PHP & MySQL", "Master student — ML"];
var indeksUloge = 0;
var indeksSlova = 0;
var brisanje = false;

function kucaj() {
	var tekst = uloge[indeksUloge];
	var element = document.getElementById("uloga");

	if (brisanje) {
		indeksSlova--;
	} else {
		indeksSlova++;
	}

	element.innerHTML = tekst.substring(0, indeksSlova);

	var pauza = brisanje ? 40 : 90;

	if (!brisanje && indeksSlova === tekst.length) {
		pauza = 1800;
		brisanje = true;
	} else if (brisanje && indeksSlova === 0) {
		brisanje = false;
		indeksUloge = (indeksUloge + 1) % uloge.length;
		pauza = 300;
	}

	setTimeout(kucaj, pauza);
}

kucaj();

// ----------------------------------------------------------------------------------------------------
// FILTER PROJEKATA — dugmad Sve / Web / Mobilno / Dizajn

function filtriraj(kategorija, dugme) {
	var projekti = document.querySelectorAll("#listaProjekata .servis1");

	for (var i = 0; i < projekti.length; i++) {
		var kat = projekti[i].getAttribute("data-kategorija");
		if (kategorija === "sve" || kat === kategorija) {
			projekti[i].classList.remove("sakriven");
		} else {
			projekti[i].classList.add("sakriven");
		}
	}

	var svaDugmad = document.querySelectorAll(".filter");
	for (var j = 0; j < svaDugmad.length; j++) {
		svaDugmad[j].classList.remove("aktivan");
	}
	dugme.classList.add("aktivan");
}

// ----------------------------------------------------------------------------------------------------
// VALIDACIJA FORME — regularni izrazi (kao u primerima sa vežbi)

function proveriFormu() {
	var ime = document.getElementById("ime");
	var email = document.getElementById("email");
	var poruka = document.getElementById("poruka");

	// Ime i prezime: dve reci, svaka pocinje velikim slovom (dozvoljena i nasa slova)
	var regIme = /^[A-ZČĆŠĐŽ][a-zčćšđž]{1,19}\s[A-ZČĆŠĐŽ][a-zčćšđž]{1,24}$/;
	var regEmail = /^[\w.+-]+@[\w-]+\.[\w.-]{2,}$/;

	var ispravno = true;

	if (!regIme.test(ime.value.trim())) {
		prikaziGresku(ime, "greskaIme", "Unesi ime i prezime, npr. Petar Petrović.");
		ispravno = false;
	} else {
		ukloniGresku(ime, "greskaIme");
	}

	if (!regEmail.test(email.value.trim())) {
		prikaziGresku(email, "greskaEmail", "Email adresa nije ispravna.");
		ispravno = false;
	} else {
		ukloniGresku(email, "greskaEmail");
	}

	if (poruka.value.trim().length < 10) {
		prikaziGresku(poruka, "greskaPoruka", "Poruka mora imati bar 10 karaktera.");
		ispravno = false;
	} else {
		ukloniGresku(poruka, "greskaPoruka");
	}

	if (!ispravno) {
		return false;
	}

	// FormSubmit (GitHub Pages): saljemo preko fetch-a, bez napustanja stranice
	if (document.getElementById("forma").action.indexOf("formsubmit.co") !== -1) {
		posaljiPoruku();
		return false;
	}

	return true; // u suprotnom forma ide normalno na kontakt.php
}

// ----------------------------------------------------------------------------------------------------
// SLANJE PORUKE preko FormSubmit-a (poruka stize na mejl)

function posaljiPoruku() {
	var forma = document.getElementById("forma");
	var status = document.getElementById("formaStatus");
	var dugme = forma.querySelector("button[type=submit]");

	dugme.disabled = true;
	dugme.innerHTML = "Šaljem...";
	status.innerHTML = "";

	var adresa = forma.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

	fetch(adresa, {
		method: "POST",
		headers: { "Accept": "application/json" },
		body: new FormData(forma)
	})
		.then(function (odgovor) { return odgovor.json(); })
		.then(function (podaci) {
			if (podaci.success === "true" || podaci.success === true) {
				status.innerHTML = "✓ Hvala! Poruka je poslata, javiću ti se uskoro.";
				forma.reset();
			} else {
				status.innerHTML = "Poruka nije poslata. Piši mi direktno na mejl.";
			}
		})
		.catch(function () {
			status.innerHTML = "Greška u vezi. Piši mi direktno na mejl.";
		})
		.finally(function () {
			dugme.disabled = false;
			dugme.innerHTML = "Pošalji poruku";
		});
}

function prikaziGresku(polje, idGreske, tekst) {
	polje.classList.add("neispravno");
	document.getElementById(idGreske).innerHTML = tekst;
}

function ukloniGresku(polje, idGreske) {
	polje.classList.remove("neispravno");
	document.getElementById(idGreske).innerHTML = "";
}

// ----------------------------------------------------------------------------------------------------
// BROJACI u sekciji "O meni" i POJAVLJIVANJE elemenata pri skrolovanju

function pokreniBrojac(element) {
	var cilj = parseInt(element.getAttribute("data-cilj"));
	var trenutno = 0;
	var interval = setInterval(function () {
		trenutno++;
		element.innerHTML = trenutno;
		if (trenutno >= cilj) {
			clearInterval(interval);
		}
	}, 200);
}

var elementiZaPojavu = document.querySelectorAll(".heading, .o-meni, .vestina-kartica, .servis1, .stavka, .kontakt-levo, .forma");
for (var k = 0; k < elementiZaPojavu.length; k++) {
	elementiZaPojavu[k].classList.add("pojavi");
}

var posmatrac = new IntersectionObserver(function (unosi) {
	unosi.forEach(function (unos) {
		if (unos.isIntersecting) {
			unos.target.classList.add("vidljivo");

			var brojaci = unos.target.querySelectorAll("[data-cilj]");
			brojaci.forEach(pokreniBrojac);

			posmatrac.unobserve(unos.target);
		}
	});
}, { threshold: 0.15 });

elementiZaPojavu.forEach(function (el) {
	posmatrac.observe(el);
});

// ----------------------------------------------------------------------------------------------------
// AKTIVAN LINK u meniju prema sekciji koja je na ekranu

var sekcije = document.querySelectorAll("section[id]");
window.addEventListener("scroll", function () {
	var trenutna = "";
	sekcije.forEach(function (s) {
		if (window.scrollY >= s.offsetTop - 120) {
			trenutna = s.getAttribute("id");
		}
	});
	document.querySelectorAll(".nav > li > a").forEach(function (link) {
		link.classList.toggle("aktivan", link.getAttribute("href") === "#" + trenutna);
	});
});

// ----------------------------------------------------------------------------------------------------
// GODINA u footeru

document.getElementById("godina").innerHTML = new Date().getFullYear();
