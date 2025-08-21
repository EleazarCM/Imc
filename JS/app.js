function CalcuarMasa() {
  let altura = document.getElementById("OperandoAL").value;
  let peso = document.getElementById("OperandoP").value;

  const url = "http://localhost:3001/IMC";
  const data = {
    //envio de datos mapeo de datos
    altura: altura,
    peso: peso,
  };

  const request = {
    //construimos la api
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data), // enviamos los datos al json
  };

  fetch(url, request) //  aqui realizamos la promesa para obtener los datos de la api
    .then((response) => {
      //Mapeamos response
      if (!response.ok) {
        //verifica respuesta de response 200 ok
        throw new Error("Error" + response.status);
      }
      return response.json(); //convertimos json
    })
    .then((data) => {
      // verificacion de datos incorrectos 
      if (isNaN(altura) || isNaN(peso) || altura <= 0 || peso <= 0) {
        alert("Por favor, ingrese altura y peso válidos.");
        return Reinicio();
      }
      // es el json enviado por el server y llenamos el div
      document.getElementById("divResultado").innerHTML =
        data.imc.toFixed(2) + "<br>" + data.mensaje; // se teamos los datos en el frond-end
    })
    .catch((error) => {
      //catch error (los then son los try)
      console.log(error);
    });
}

//funcion para limpiar datos
function Reinicio() {
  forma.reset();
  document.getElementById("divResultado").innerHTML = "Resultado";
}
