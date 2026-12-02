let grupos

funcition sortear() {

    let sortear() {
        Escolha um numero aleatorio de 1, 2, 3, 4 
    let sortear = Math.floor(Math.radom()* 4);
     grupos[sorteados]++;
     document.getElementById("g" + sorteado).innerText = grupos[sorteado];
     if(grupos[sorteado] === 10){
        document.getElementById("resultado").innerText = 
        "O grupo" + (sorteado + 1) +"venceu!";

        document.getElementById("botao").disabled = true;

     }
    }
}