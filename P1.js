const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const ip = document.getElementById("ip").value;

    const partes = ip.split(".");

    if(partes.length !== 4){
        resultado.textContent = "IP inválida";
        return;
    }

    let ipBinaria = [];

    for(let i = 0; i < partes.length; i++){

        let numero = Number(partes[i]);

        if(numero < 0 || numero > 255 || isNaN(numero)){
            resultado.textContent = "IP inválida";
            return;
        }

        ipBinaria.push(numero.toString(2).padStart(8, "0"));
    }

    resultado.textContent = ipBinaria.join(".");
});


