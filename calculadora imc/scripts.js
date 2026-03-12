
function calcular() {

    
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let imc = peso / (altura * altura);

    if (imc < 18.5) {
        document.getElementById("resultado-peso").textContent = "Abaixo do Peso";    
    } 
        else if (imc >= 18.5 && imc <= 24.9) {
            document.getElementById("resultado-peso").textContent = "Peso Normal";
        }   
            else if (imc >= 25.0 && imc <= 29.9) {
                document.getElementById("resultado-peso").textContent = "Sobre Peso";
            } 
                else if (imc >= 30.0 && imc <= 34.9) {
                    document.getElementById("resultado-peso").textContent = "Obesidade Grau I";
                }
                    else if (imc >= 35.0 && imc <= 39.9) {
                        document.getElementById("resultado-peso").textContent = "Obesidade Grau II";
                    }   
                        else {
                            document.getElementById("resultado-peso").textContent = "Obesidade Mórbida";
                        }

    document.getElementById("resultado-IMC").textContent = "IMC = " + imc.toFixed(2);
}


//Menor que 18,5  Abaixo do peso.
//18,5 – 24,9  Peso normal.
//25,0 – 29,9  Sobrepeso.
//30,0 – 34,9  Obesidade Grau I.
//35,0 – 39,9  Obesidade Grau II 
//Maior que 40,0  Obesidade Grau III