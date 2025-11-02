function converter() {
      const c = document.getElementById("celsius").value;
      const f = document.getElementById("fahrenheit").value;
      const k = document.getElementById("kelvin").value;

      let celsius, fahrenheit, kelvin;

      if (c !== "") { // converte de Celsius
        celsius = parseFloat(c);
        fahrenheit = (celsius * 9/5) + 32;
        kelvin = celsius + 273.15;
      } else if (f !== "") { // converte de Fahrenheit
        fahrenheit = parseFloat(f);
        celsius = (fahrenheit - 32) * 5/9;
        kelvin = celsius + 273.15;
      } else if (k !== "") { // converte de Kelvin
        kelvin = parseFloat(k);
        celsius = kelvin - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
      } else {
        document.getElementById("resultado").textContent = "Digite um valor em qualquer escala!";
        return;
      }

      // Mostra os resultados com 2 casas decimais
      document.getElementById("resultado").innerHTML =
        `Celsius: ${celsius.toFixed(2)} °C<br>` +
        `Fahrenheit: ${fahrenheit.toFixed(2)} °F<br>` +
        `Kelvin: ${kelvin.toFixed(2)} K`;

      // Atualiza os campos para refletir os valores
      document.getElementById("celsius").value = celsius.toFixed(2);
      document.getElementById("fahrenheit").value = fahrenheit.toFixed(2);
      document.getElementById("kelvin").value = kelvin.toFixed(2);
}