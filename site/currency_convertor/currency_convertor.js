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

async function getRate(base,quote) {
    const url = 'https://api.frankfurter.dev/v2/rate/' + base + '/' + quote;
    try {
        const response = await fetch(url);
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function convert() {
    let amount = document.getElementById("amount").value;
    let base = document.getElementById("FromCurrency").value;
    let quote = document.getElementById("ToCurrency").value;

    let data = await getRate(base,quote)
    let rate = data.rate
    let result = amount * rate

    document.getElementById("result").value = result

    sentence()
    tableDetails()

    let neon = document.getElementById('currency-container');

    neon.style.boxShadow = '10px 10px 20px #16A34A80';
    setTimeout(() => {
        neon.style.boxShadow = '10px 10px 20px #2323ff80';
    }, 250);
}

function reverseCurrencies() {
    const from = document.getElementById("FromCurrency");
    const to = document.getElementById("ToCurrency");
    const temp = from.value;
    from.value = to.value;
    to.value = temp;
    convert();
}

document.getElementById("amount").addEventListener("input", convert);
document.getElementById("FromCurrency").addEventListener("change", convert);
document.getElementById("ToCurrency").addEventListener("change", convert);
document.getElementById("reverse").addEventListener("click", reverseCurrencies);

async function getDetails(currency) {
    const url = 'https://api.frankfurter.dev/v2/currency/' + currency;
    try {
        const response = await fetch(url);
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    } catch (error) {
        console.error(error.message);
    }
}

async function sentence() {
    let amount = document.getElementById("amount").value;
    let base = document.getElementById("FromCurrency").value;
    let quote = document.getElementById("ToCurrency").value;
    let result = document.getElementById("result").value


    let baseDetails = await getDetails(base);
    let quoteDetails = await getDetails(quote);

    const sentence = document.getElementById("currency-sentence");

    sentence.innerText = amount +
        (baseDetails.symbol !== null ? baseDetails.symbol : "") +
        " (" + baseDetails.name + ") égal " +
        result +
        (quoteDetails.symbol !== null ? quoteDetails.symbol : "") +
        " (" + quoteDetails.name + ") aujourd'hui à " + time();
}

function time() {
    return new Date().toLocaleTimeString()
}


async function tableDetails() {
    let base = document.getElementById("FromCurrency").value;
    let quote = document.getElementById("ToCurrency").value;
    const tbody = document.getElementById("currency-table-body");

    tbody.innerHTML = "";


    let baseDetails = await getDetails(base);
    let quoteDetails = await getDetails(quote);

    let baseRow = document.createElement("tr");

    baseRow.innerHTML = `
            <td>${baseDetails.iso_code}</td>
            <td>${baseDetails.name}</td>
            <td>${baseDetails.symbol !== null ? baseDetails.symbol : "Non disponible"}</td>
            <td>${baseDetails.type}</td>
            <td>${baseDetails.start_date}</td>
        `;


    tbody.appendChild(baseRow);

    let quoteRow = document.createElement("tr");

    quoteRow.innerHTML = `
            <td>${quoteDetails.iso_code}</td>
            <td>${quoteDetails.name}</td>
            <td>${quoteDetails.symbol !== null ? quoteDetails.symbol : "Non disponible"}</td>
            <td>${quoteDetails.type}</td>
            <td>${quoteDetails.start_date}</td>
        `;


    tbody.appendChild(quoteRow);
    
}
