const display = document.getElementById("display");

// Button clicks
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "C") {
            clearDisplay();
        } 
        else if (value === "=") {
            calculate();
        } 
        else {
            appendValue(value);
        }
    });
});

// Keyboard support
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    } 
    else if (key === "Enter") {
        calculate();
    } 
    else if (key === "Backspace") {
        display.innerText = display.innerText.slice(0, -1) || "0";
    } 
    else if (key === "Escape") {
        clearDisplay();
    }
});

// Functions
function appendValue(value) {
    if (display.innerText === "0") {
        display.innerText = value;
    } else {
        display.innerText += value;
    }
}

function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}

function clearDisplay() {
    display.innerText = "0";
}