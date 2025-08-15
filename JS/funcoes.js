//Função da validação de dados (Recomendo Não mexer!)
function validacaoDeDados(){
    let num1 = parseFloat(document.getElementById("cat1").value);
    let num2 = parseFloat(document.getElementById("cat2").value);

    if (isNaN(num1)) {

        return false; // Retorna apenas false se inválido
    }
    
    if (isNaN(num2)) {
        
        return false; // Retorna apenas false se inválido
    }
    
    return true; // Retorna true se tudo for válido
}
//A função do calculo da Hipotenusa!
//Comando event ou event.preventaDefault evita a repetição do carregamento que estava afetando limitando exposição do resultando
function calcularHipotenusa(event){
    event.preventDefault();

    //Aqui mudei para a musa mostrar tambem o resultado dela e poder fazer as expressões faciais dela para ela estra dentro do js e do função
    const musa= document.getElementById("musa");
    const resultado= document.getElementById("resultado");

    if (!validacaoDeDados()){ // Se falhar, sai da função e faz a animação de Inválido1

        musa.src= "IMG/Musa_inválido.png"
        resultado.innerHTML = "Erro: valores inválidos!";
        resultado.classList.add("visivel");
        falar("Algo está errado!");
        return;
}    
    // animação de calculando
    musa.src = "IMG/Musa_pensando.png";
    resultado.classList.remove("visivel"); // esconde antes
    falar("Hmm... estou calculando...");

    //Esse setTimeout e a configuração que eu usei pra duração do tempo da fala da musa e do tempo das expressões dela cada 1000= 1 segundo
    setTimeout(() => {

    const num1 = parseFloat(document.getElementById("cat1").value);
    const num2 = parseFloat(document.getElementById("cat2").value);

    const resultadoCalculo = Math.sqrt(num1*num1 + num2*num2).toFixed(2);//calculo de hipotenusa (a^2= b^2 + c^2),e duas casas decimais
    
    //Animação se houver erro no cálculo
    if (isNaN(resultadoCalculo)) {
            musa.src = "IMG/Musa_erro.png";
            resultado.innerHTML = "O cálculo não pode ser realizado.";
            falar("Não entendi nada!");
        } else {
            //Animação de conclusão do resultado
            musa.src = "IMG/Musa_sucesso.png";
            resultado.innerHTML = `A hipotenusa é: ${resultadoCalculo}`;
            falar("A hipotenusa é " + resultadoCalculo + "!");
        }

        resultado.classList.add("visivel");

        // Volta para a imagem padrão depois de 3 segundos
        setTimeout(() => {
            musa.src = "IMG/Musa_Padrão.png";
        }, 5000);
    }, 1500); // tempo da animação de calculando
}
    //  Aqui e a duração e efeitos de dialogo da musa 
  function falar(texto) {
  const balao = document.getElementById("balao");
  balao.textContent = texto;
  balao.classList.add("visivel");


  // Esconde o balão após 3 segundos
  setTimeout(() => {
    balao.classList.remove("visivel");
  }, 5000);
}  