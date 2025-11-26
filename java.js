let display = document.getElementById("display");

// Ekrana sayı ve operatör ekleme
function appendValue(value) {
    display.value += value;
}

// Ekranı temizleme
function clearDisplay() {
    display.value = "";
}

// Hesaplama
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Hata!";
    }
}
