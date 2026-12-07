// ---------- Données ----------
// exercices.js fournit la variable BIBLIO (muscle -> liste d'exercices)

let seanceEnCours = [];
let seanceLancee = null;
let etape = 0;
let serieActuelle = 1;
let minuteur = null;

const $ = (id) => document.getElementById(id);

function lireSeances() {
  try { return JSON.parse(localStorage.getItem('ironcore_seances')) || []; }
  catch (e) { return []; }
}
function ecrireSeances(liste) {
  localStorage.setItem('ironcore_seances', JSON.stringify(liste));
}

// ---------- Navigation ----------
function showPage(nom) {
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === nom));
  document.querySelectorAll('.menu a, .tabbar a').forEach(a => a.classList.toggle('actif', a.dataset.page === nom));
   window.scrollTo(0, 0);
  if (nom === 'seances') afficherSeances();
  if (nom === 'createur') afficherSeanceEnCours();
}

document.addEventListener('click', (e) => {
  const cible = e.target.closest('[data-page]');
  if (cible) {
    e.preventDefault();
    showPage(cible.dataset.page);
  }
});

// ---------- Bibliothèque ----------
function construireListeMuscles(conteneur, quandClic) {
  conteneur.innerHTML = '';
  Object.keys(BIBLIO).forEach(muscle => {
    const b = document.createElement('button');
    b.className = 'row-btn';
    b.innerHTML = muscle + '' + BIBLIO[muscle].length + ' exercices ›';
    b.addEventListener('click', () => quandClic(muscle));
    conteneur.appendChild(b);
  });
}

construireListeMuscles($('liste-muscles'), (muscle) => {
  $('biblio-muscles').hidden = true;
  $('biblio-exos').hidden = false;
  $('nom-muscle').textContent = muscle;
  const zone = $('exercices');
  zone.innerHTML = '';
  BIBLIO[muscle].forEach(exo => {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML = '' + exo.nom + '' + exo.conseil + '';
    zone.appendChild(c);
  });
});

$('biblio-retour').addEventListener('click', () => {
  $('biblio-exos').hidden = true;
  $('biblio-muscles').hidden = false;
});

// ---------- Créateur de séance ----------
construireListeMuscles($('choix-muscles'), (muscle) => {
  $('choix-muscles').hidden = true;
  $('choix-exos').hidden = false;
  const zone = $('choix-exos-liste');
  zone.innerHTML = '';
  BIBLIO[muscle].forEach(exo => {
    const c = document.createElement('div');
    c.className = 'card exo-line';
    c.innerHTML = '' + exo.nom + '';
    const b = document.createElement('button');
    b.className = 'btn small';
    b.textContent = 'Ajouter';
    b.addEventListener('click', () => {
      seanceEnCours.push({ nom: exo.nom, series: 3, reps: 10, repos: 60 });
      afficherSeanceEnCours();
      b.textContent = 'Ajouté ✓';
    });
    c.appendChild(b);
    zone.appendChild(c);
  });
});

$('choix-retour').addEventListener('click', () => {
  $('choix-exos').hidden = true;
  $('choix-muscles').hidden = false;
});

function afficherSeanceEnCours() {
  const zone = $('seance-en-cours');
  zone.innerHTML = '';
  if (seanceEnCours.length === 0) {
    zone.innerHTML = ' Aucun exercice pour le moment. Ajoute-en ci-dessous.';
    return;
  }
  seanceEnCours.forEach((exo, i) => {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML =
      '' + exo.nom + '' +
      '' +
      '' +
      '' +
      '';
    const sup = document.createElement('button');
    sup.className = 'btn danger small';
    sup.style.marginTop = '0.8rem';
    sup.textContent = 'Retirer';
    sup.addEventListener('click', () => { seanceEnCours.splice(i, 1); afficherSeanceEnCours(); });
    c.appendChild(sup);
    zone.appendChild(c);
  });
  zone.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('input', () => {
      seanceEnCours[inp.dataset.i][inp.dataset.champ] = Math.max(0, parseInt(inp.value) || 0);
    });
  });
}

$('enregistrer').addEventListener('click', () => {
  const nom = $('nom-seance').value.trim() || 'Ma séance';
  if (seanceEnCours.length === 0) { alert('Ajoute au moins un exercice.'); return; }
  const liste = lireSeances();
  liste.push({ id: Date.now(), nom: nom, exercices: seanceEnCours });
  ecrireSeances(liste);
  seanceEnCours = [];
  $('nom-seance').value = '';
  showPage('seances');
});

// ---------- Mes séances ----------
function afficherSeances() {
  const zone = $('liste-seances');
  const liste = lireSeances();
  zone.innerHTML = '';
  if (liste.length === 0) {
    zone.innerHTML = ' Tu n\'as pas encore de séance enregistrée.';
    return;
  }
  liste.forEach(s => {
    const c = document.createElement('div');
    c.className = 'card';
    c.innerHTML = '' + s.nom + '' + s.exercices.length + ' exercice(s) : ' +
      s.exercices.map(e => e.nom).join(', ') + '';
    const actions = document.createElement('div');
    actions.className = 'actions';
    const lancer = document.createElement('button');
    lancer.className = 'btn accent small';
    lancer.textContent = 'Lancer';
    lancer.addEventListener('click', () => demarrerSeance(s));
    const sup = document.createElement('button');
    sup.className = 'btn danger small';
    sup.textContent = 'Supprimer';
    sup.addEventListener('click', () => {
      if (confirm('Supprimer cette séance ?')) {
        ecrireSeances(lireSeances().filter(x => x.id !== s.id));
        afficherSeances();
      }
    });
    actions.appendChild(lancer);
    actions.appendChild(sup);
    c.appendChild(actions);
    zone.appendChild(c);
  });
}

// ---------- Lancer une séance ----------
function demarrerSeance(s) {
  seanceLancee = s;
  etape = 0;
  serieActuelle = 1;
  $('lancer-titre').textContent = s.nom;
  showPage('lancer');
  afficherEtape();
}

function afficherEtape() {
  clearInterval(minuteur);
  const exo = seanceLancee.exercices[etape];
  const total = seanceLancee.exercices.length;
  $('lancer-progression').textContent = 'Exercice ' + (etape + 1) + ' sur ' + total;
  $('lancer-contenu').innerHTML =
    '' +
    '' +
    '' + exo.nom + '' +
    ' Série ' + serieActuelle + ' sur ' + exo.series + '' + exo.reps + ' répétitions' +
    '' +
    '';
  $('serie-faite').addEventListener('click', serieTerminee);
}

function serieTerminee() {
  const exo = seanceLancee.exercices[etape];
  const derniereSerie = serieActuelle >= exo.series;
  const dernierExo = etape >= seanceLancee.exercices.length - 1;
  if (derniereSerie && dernierExo) { finSeance(); return; }
  lancerRepos(exo.repos, derniereSerie);
}

function lancerRepos(secondes, changerExo) {
  let reste = secondes;
  $('lancer-contenu').innerHTML =
    ' Repos' +
    '' + reste + '' +
    '';
  const suite = () => {
    clearInterval(minuteur);
    if (changerExo) { etape++; serieActuelle = 1; } else { serieActuelle++; }
    afficherEtape();
  };
  $('passer').addEventListener('click', suite);
  if (reste <= 0) { suite(); return; }
  minuteur = setInterval(() => {
    reste--;
    $('chrono').textContent = reste;
    if (reste <= 0) {
      if (navigator.vibrate) navigator.vibrate(300);
      suite();
    }
  }, 1000);
}

function finSeance() {
  clearInterval(minuteur);
  $('lancer-progression').textContent = '';
  $('lancer-contenu').innerHTML =
    ' Séance terminée 💪' +
    ' Bravo, belle séance !' +
    '';
}

$('quitter').addEventListener('click', () => {
  clearInterval(minuteur);
  showPage('seances');
});

// ---------- Démarrage ----------
showPage('accueil');