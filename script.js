// VERIFICA SE TEM ITEM SALVO
// Executa assim que a página carrega para recuperar o histórico se tiver algo salvo
let catetoSalvo = localStorage.getItem("ultimoCateto"); // Pega o texto exato do resultado salvo no navegador
if (catetoSalvo) {
    document.getElementById("resultado").innerHTML = catetoSalvo;
    // Garante que a caixinha branca aparece se houver histórico salvo
    document.querySelector('.container-resultado').style.display = 'block';
    document.querySelector('.btn-limpar').style.display = 'inline-block';
}
let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️"; // Deixa o botão como Sol
}

// Função para calcular o cateto desconhecido
function calcularCateto() {
    // Pegar os dados em formato de texto (String) que o usuário digitou
    let hipotenusa = document.getElementById("a").value.trim();
    let catetoConhecido = document.getElementById("b").value.trim();
    let resultado = document.getElementById("resultado"); 
    
    // Converte para números reais para fazer as validações matemáticas
    let num1 = Number(hipotenusa);
    let num2 = Number(catetoConhecido);

    // Conferir se os campos estão vazios,se são numeros,ou se são iguaia ou menores que zero
    if (hipotenusa === "" || isNaN(num1) || catetoConhecido === "" || isNaN(num2) || num1 <= 0 || num2 <= 0) { 
        // mensagem de erro para caso o usuário digitar um número negativo ou zero.
        if (hipotenusa !== "" && catetoConhecido !== "" && (num1 <= 0 || num2 <= 0)) {
            resultado.innerHTML = "A hipotenusa e o cateto devem ser números positivos maiores que zero ❌.";
        } else {
            resultado.innerHTML = "Por favor, insira os números para calcular o cateto desconhecido ❌.";
        }

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
       // mostra o botão de limpar
        document.querySelector('.btn-limpar').style.display = 'inline-block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('a').focus(); 
        return; // Para o código aqui se houver erro
    }
    // Verifica se o cateto conhecido é maior ou igual à hipotenusa, o que não é possível em um triângulo retângulo
    if (num2 >= num1) {
        resultado.innerHTML = "O cateto conhecido deve ser menor que a hipotenusa ❌.";

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        // mostra o botão de limpar
        document.querySelector('.btn-limpar').style.display = 'inline-block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('a').focus(); 
        return; // Para o código aqui se houver erro
    }
    // Limpa qualquer estilo de erro antigo:
    document.body.style.backgroundColor = ""; 
    resultado.style.color = ""; 

    //Calcular o cateto desconhecido (Fórmula: cateto = √(hipotenusa² - cateto²))
    // Eleva os valores ao quadrado, subtrai e depois tira a raiz quadrada
    //Math.sqrt() é a função de raiz quadrada, e o operador ** é para potência (eleva ao quadrado)
    let catetoDesconhecido = Math.sqrt((num1 ** 2) - (num2 ** 2));
    // Arredonda para 2 casas decimais se for um numero com muitas casas,deixa como está se for um número inteiro
    let resultadoCateto = parseFloat(catetoDesconhecido.toFixed(2));
    // Exibir o resultado na tela
    resultado.innerHTML = `Hipotenusa: <strong>${num1}</strong> <br> Cateto Conhecido: <strong>${num2}</strong> <br> Cateto Desconhecido: <strong>${resultadoCateto}</strong> ✅`;

    // Salva o texto exato do resultado na memória do navegador
    localStorage.setItem("ultimoCateto", resultado.innerHTML);

    // Caixinha branca aparece para mostrar o resultado de sucesso
    document.querySelector('.container-resultado').style.display = 'block';
     // mostra o botão de limpar
    document.querySelector('.btn-limpar').style.display = 'inline-block';
}

// Função de limpar campos
function limpar() {
   let resultado = document.getElementById("resultado");
   document.getElementById("a").value = "";
   document.getElementById("b").value = "";
   resultado.innerHTML = "";
   document.body.style.backgroundColor = "";
   resultado.style.color = "";
   // Apaga o registro do navegador para não voltar ao atualizar a página
   localStorage.removeItem("ultimoCateto");
   document.getElementById('a').focus();
   document.querySelector('.container-resultado').style.display = 'none'; // Esconde caixinha branca
   document.querySelector('.btn-limpar').style.display = 'none';          // Esconde o botão de limpar
}

// Função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. Liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // O botão vira Sol
        localStorage.setItem("modoEscuro", "ativado"); // Salva que está ativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo escuro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        }
    } else {
        botao.innerText = "🌙"; // O botão vira Lua
        localStorage.setItem("modoEscuro", "desativado"); // Salva que foi desativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo claro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        }
    }
}