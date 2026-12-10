// Selecting HTML Elements

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const result = document.getElementById("result");
const exchangeRate = document.getElementById("exchangeRate");
const errorMessage = document.getElementById("errorMessage");


// Currency Conversion Function

async function convertCurrency() {

    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    errorMessage.textContent = "";

    // Input Validation

    if (amountInput.value.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = "Please enter a valid amount.";
        result.textContent = "--";
        exchangeRate.textContent = "Exchange rate will appear here.";
        return;
    }

    // Same Currency Conversion

    if (from === to) {
        result.textContent = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: to
        }).format(amount);

        exchangeRate.textContent = `1 ${from} = 1 ${to}`;
        return;
    }

    // Show Loading Message

    convertBtn.textContent = "Converting...";
    convertBtn.disabled = true;

    try {

        // Fetch Exchange Rate from API

        const response = await fetch(
            `https://api.frankfurter.dev/v2/rate/${from}/${to}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rates.");
        }

        const data = await response.json();

        const rate = data.rate;
        const convertedAmount = amount * rate;

        // Display Converted Amount

        result.textContent = new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: to
        }).format(convertedAmount);

        // Display Exchange Rate

        exchangeRate.textContent =
            `1 ${from} = ${rate} ${to} | Rate date: ${data.date}`;

    }

    catch (error) {

        errorMessage.textContent =
            "Something went wrong. Please try again.";

        result.textContent = "--";
        exchangeRate.textContent = "Exchange rate unavailable.";

        console.error(error);

    }

    finally {

        convertBtn.textContent = "Convert Currency";
        convertBtn.disabled = false;

    }

}


// Swap Currency Function

swapBtn.addEventListener("click", function () {

    const temporaryCurrency = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temporaryCurrency;

    convertCurrency();

});


// Convert Button Event

convertBtn.addEventListener("click", convertCurrency);


// Initial Conversion

convertCurrency();
