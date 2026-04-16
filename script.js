const display = document.getElementById('display');

// Добавляет символ на экран
function appendToDisplay(input) {
    display.value += input;
}

// Очищает весь экран
function clearDisplay() {
    display.value = "";
}

// Удаляет последний символ
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Выполняет расчет
function calculate() {
    try {
        // eval() выполняет строку как математическое выражение
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Ошибка";
        setTimeout(clearDisplay, 1500); // Очистить через 1.5 сек
    }
}