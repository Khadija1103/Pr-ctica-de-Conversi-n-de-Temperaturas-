function convertir() {

    const valor = document.getElementById("celsius").value.trim();
    const temperatura = Number(valor);

    if (valor === "" || isNaN(temperatura)) {
        document.getElementById("resultado").innerHTML =
            "<p style='color:red;'>❌ Error: Ingresa un número válido.</p>";
        return;
    }

    const kelvin = (temperatura + 273.15).toFixed(2);
    const fahrenheit = ((temperatura * 9 / 5) + 32).toFixed(2);

    document.getElementById("resultado").innerHTML = `
        <p>🌡️ Grados Kelvin: ${kelvin}</p>
        <p>🔥 Grados Fahrenheit: ${fahrenheit}</p>
    `;

    console.log(`Grados Kelvin: ${kelvin}`);
    console.log(`Grados Fahrenheit: ${fahrenheit}`);
}

function reiniciar() {
    document.getElementById("celsius").value = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("celsius").focus();
}