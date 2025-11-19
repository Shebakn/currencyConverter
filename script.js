const inpFrom = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency   = document.getElementById("to-currency");
const result = document.getElementById("result");
const btnSwap = document.getElementById("swap");
const btnThemeToggle = document.getElementById("themeToggle");
const btnClear = document.getElementById("clear-btn");

result.textContent=0;
const currencies = {
    USD: {
        textContent: "USD — الدولار الأمريكي",
        to: {
            EUR: 0.86,
            SAR: 3.75,
            EGP: 47.20,
            YER: 1500
        }
    },
    EUR: {
        textContent: "EUR — اليورو",
        to: {
            USD: 1.16,
            SAR: 4.35,
            EGP: 50,
            YER: 290
        }
    },
    SAR: {
        textContent: "SAR — الريال السعودي",
        to: {
            USD: 0.27,
            EUR: 0.23,
            YER: 425,
            EGP: 12.5
        }
    },
    EGP: {
        textContent: "EGP — الجنيه المصري",
        to: {
            USD: 0.021,   // 1 / 47.2
            EUR: 0.02,    // 1 / 50
            SAR: 0.08,    // 1 / 12.5
            YER: 5.3      // تقريبا
        }
    },
    YER: {
        textContent: "YER — الريال اليمني",
        to: {
            USD: 0.004, 
            EUR: 0.0035,  
            SAR: 0.0024, 
            EGP: 0.19     
        }
    }
};

// clear fields
let clear = function(){
    result.textContent = "";
    inpFrom.value = "";
}
// change theme
let changeTheme = function(){
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}
// create lable options
let createOptions = function(lable) {
    Object.entries(currencies).forEach(([key, value]) => {
        // check if option is already exists
        let exists = Array.from(lable.options).some(option => option.value === key);

        if (!exists){
            let option = document.createElement("option");
            option.value = key;
            option.textContent = value.textContent;
            lable.appendChild(option);
        }
    });
};

// convert currency
let exchangeCurrency = function(from, to){
    return (from * to).toFixed(2);
};

// calculate result
let calculateResult = function(){
    amount = parseFloat(inpFrom.value);

    if (isNaN(amount) || inpFrom.value === "") {
        result.textContent = "";   
        return;                   
    }

    if(currencies[fromCurrency.value] && currencies[fromCurrency.value].to[toCurrency.value]){
        newAmount = exchangeCurrency(amount, currencies[fromCurrency.value].to[toCurrency.value]);
        result.textContent = newAmount;
    }
}

// swap options
let swapOptions = function(){
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    calculateResult();
}

// load theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
// onload
createOptions(fromCurrency);
createOptions(toCurrency);
toCurrency.value = "EUR";
// listeners
btnSwap.addEventListener("click", swapOptions);
inpFrom.addEventListener("keyup", calculateResult);
fromCurrency.addEventListener("change", calculateResult);
toCurrency.addEventListener("change", calculateResult);
btnThemeToggle.addEventListener("click", changeTheme)
btnClear.addEventListener("click", clear);