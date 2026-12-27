async function getCurrencies() {
    const url = 'https://api.frankfurter.dev/v2/currencies';
    const response = await fetch(url);
    const result = await response.json();
    return result;
}

function displayCurrencies(select, currencies) {
    currencies.forEach(currency => {
        const option = document.createElement("option");
        option.value = currency.iso_code;
        option.textContent = currency.name + " (" + currency.iso_code + ")";
        select.appendChild(option);
    });
}

async function display() {
    const currencies = await getCurrencies();
    displayCurrencies(document.getElementById("FromCurrency"), currencies);
    displayCurrencies(document.getElementById("ToCurrency"), currencies);
}

display();

async function getData(base,quotes) {

    const path = '/v2/rates';

    const parameters = '?base=' + base + '&quotes=' + quotes.join(",");
    
    const url = 'https://api.frankfurter.dev' + path + parameters;

    try {
        const response = await fetch(url);
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error(error.message);
    }
}
