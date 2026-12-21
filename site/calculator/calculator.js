// Variables
const ecran = document.getElementById('ecran');
let calcul = '';

// Fonctions
// Fonction qui arrondit un nombre à 10 décimales
function arrondir(nombre) {
    return Number(nombre.toFixed(10));
}

// Fonction qui met à jour l'écran et la variable calcul
function screenUpdate(value) {
    ecran.innerText += value;
    calcul += value;
}

// Fonction qui supprime le contenu de l'écran et réinitialise la variable calcul
function allClear() {
    ecran.innerText = '';
    calcul = '';
}

// Fonction qui renvoie le resultat du calcul dans la variable calcul
function getResult() {
    return eval(calcul);
}

// Fonction qui associe une action à chaque bouton
function button(value) {

    if (value === '√') {
        if (calcul === '') {
            ecran.innerText = 'Erreur';
            calcul = '';
        }
        else {
            let nombre = getResult();
            if (nombre < 0 || !Number.isFinite(nombre)) {
                ecran.innerText = 'Erreur';
                calcul = '';
            }
            else {
                let resultat = arrondir(Math.sqrt(nombre));
                ecran.innerText = resultat;
                calcul = String(resultat);
            }
        }
    }

    else if (value === '²') {
        ecran.innerText += '²';
        calcul += '**2';
    }

    else if (value === '%') {
        ecran.innerText += '%';
        calcul += '/100';
    }

    else {
        screenUpdate(value);
    }
}

// Fonction qui calcul le résultat du calcul et l'affiche à l'écran qaund on appuie sur le bouton "="
function calculate() {
    try {
        let resultat = getResult();
        if (!Number.isFinite(resultat)) {
            ecran.innerText = 'Erreur';
            calcul = '';
        }
        else {
            resultat = arrondir(resultat);
            ecran.innerText = resultat;
            calcul = String(resultat);
            if (calcul === '0') {
                calcul = '';
            }
            else if (calcul ==='67') {
                document.body.style.backgroundImage = "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnLPE799qAj8M4VXL4WjXBaCcMwGNaZMBdKpJxHw8JOA&s=10')";
                setTimeout(() => {
                    document.body.style.backgroundImage = 'none';
                }, 2000);
            }
        }
    }
    catch {
        ecran.innerText = 'Erreur';
        calcul = '';
    }
}
