function screenUpdate(value) {
    document.getElementById('ecran').textContent += value;
}

function clearScreen() {
    document.getElementById('ecran').textContent = '';
}

function button(value) {
    screenUpdate(value);
}

function calculate() {
    let calcul = document.getElementById('ecran').textContent;
    document.getElementById('ecran').textContent = eval(calcul);
}