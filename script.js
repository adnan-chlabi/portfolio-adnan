// choix de la langue (FR / EN)
function langue(l) {
  document.documentElement.lang = l;
  try { localStorage.setItem('langue', l); } catch (e) {}
}

var l = 'fr';
try {
  l = localStorage.getItem('langue') || (navigator.language.indexOf('fr') == 0 ? 'fr' : 'en');
} catch (e) {}
langue(l);

// menu de la page d'accueil
function afficher(nom) {
  var panneaux = document.querySelectorAll('.panneau');
  for (var i = 0; i < panneaux.length; i++) {
    panneaux[i].hidden = (panneaux[i].id != nom);
  }
  var boutons = document.querySelectorAll('.menu button');
  for (var i = 0; i < boutons.length; i++) {
    boutons[i].className = (boutons[i].dataset.p == nom) ? 'actif' : '';
  }
}

if (document.querySelector('.menu')) {
  var nom = location.hash.slice(1);
  if (!document.getElementById(nom)) nom = 'projets';
  afficher(nom);
}
