/* Lógica de programação 

Variável - Pedacinho de memória 
que eu posso guardar o que eu quiser


Função - Pedacinho de código QUE só EXECUTA
Quando é chamado


// Algoritmo do nosso sistema
// Lógica de programação

[x] Saber quem é o botão
[x] Saber quando o botão foi clicado
[x] Saber quem é o textarea
[x] Pegar o que tem dentro dele
[x] Enviar para a IA
[x] Pegar a resposta da IA e colocar na tela
[] Estilizar a resposta

// Ir no HTML e pegar o botão
// HTML = document (documento) - é o nosso HTML
// Selecionar (querySelector)
// Quem ? Botão
// Apelido para o botão - classes(class) = .
// fetch - ferramenta do JS para se comunicar com o servidor

*/

// Descobrir quem é o botão
let botao = document.querySelector(".botao-gerar")

let chave = "AIzaSyCJVp2LVCb2iESpUUUTAjP6MNDGvOFSmPI"

let endereco = "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=" + chave

// Criei a função que será chamada quando clicar no botão
// async / await - para esperar a resposta da IA
async function gerarCodigo() {
    // value = valor
    let textoUsuario = document.querySelector(".caixa-texto").value

    let blocoCodigo = document.querySelector(".bloco-codigo")
    let resultadoCodigo = document.querySelector(".resultado-codigo")

    // endereço / configurações
    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            text: `Você é um gerador de código HTML e CSS. Responda somente com código puro. Nunca use crases, markdown ou explicações. Formato: primeiro <style> com o CSS, depois o HTML. ${textoUsuario}`
                        }
                    ]
                }
            ]
        })
    })

    let dados = await resposta.json()
    let resultadoIA = dados.candidates[0].content.parts[0].text

    blocoCodigo.textContent = resultadoIA
    resultadoCodigo.srcdoc = resultadoIA

    //document.querySelector(".resultado").innerText = resultadoIA

}

// ficar de olho no botão, quando clicado chamar o gerarCodigo
botao.addEventListener("click", gerarCodigo)


// vizinho curioso (addEventListener)
// adicionar ouvinte de eventos
// Evento = clique, digitei....