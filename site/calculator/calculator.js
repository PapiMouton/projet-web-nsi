// Variables
const screen = document.getElementById('screen');
let calcul = '';

// Fonctions
// Fonction qui arrondit un nombre à 10 décimales
function arrondir(nombre) {
    return Number(nombre.toFixed(10));
}

// Fonction qui met à jour l'écran et la variable calcul
function screenUpdate(value) {
    screen.innerText += value;
    calcul += value;
}

// Fonction qui supprime le contenu de l'écran et réinitialise la variable calcul
function allClear() {
    screen.innerText = '';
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
            screen.innerText = 'Erreur';
            errorAnimation();
            calcul = '';
        }
        else {
            let nombre = getResult();
            if (nombre < 0 || !Number.isFinite(nombre)) {
                screen.innerText = 'Erreur';
                errorAnimation();
                calcul = '';
            }
            else {
                let resultat = arrondir(Math.sqrt(nombre));
                screen.innerText = resultat;
                result();
                calcul = String(resultat);
            }
        }
    }

    else if (value === '²') {
        screen.innerText += '²';
        calcul += '**2';
    }

    else if (value === '%') {
        screen.innerText += '%';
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
            screen.innerText = 'Erreur';
            errorAnimation();
            calcul = '';
        }
        else {
            resultat = arrondir(resultat);
            screen.innerText = resultat;
            result();
            calcul = String(resultat);
            if (calcul === '0') {
                calcul = '';
            }
            else if (calcul ==='6767') {
                document.body.style.backgroundImage = "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnLPE799qAj8M4VXL4WjXBaCcMwGNaZMBdKpJxHw8JOA&s=10')";
                setTimeout(() => {
                    document.body.style.backgroundImage = 'none';
                }, 2000);
            }
        }
    }
    catch {
        screen.innerText = 'Erreur';
        errorAnimation();
        calcul = '';
    }
}

// Fonction qui affiche une animation d'erreur sur l'écran
function errorAnimation() {
    let screen = document.getElementById('screen');

    screen.style.backgroundColor = 'rgb(255 0 0 / 25%)';
    setTimeout(() => {
        screen.style.backgroundColor = '';
    }, 250);
}

// Fonction qui affiche une animation de succès sur l'écran
function result() {
    let screen = document.getElementById('screen');

    screen.style.backgroundColor = 'rgb(0 255 0 / 25%)';
    setTimeout(() => {
        screen.style.backgroundColor = '';
    }, 250);
}