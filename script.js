// ==================== DADOS DO PROJETO ====================

// Lista de perguntas e alternativas
const perguntas = [
    {
        enunciado: "Qual é o principal objetivo da Inteligência Artificial?",
        alternativas: [
            {
                texto: "Substituir completamente os humanos",
                afirmacao: "Você acredita que a IA deve substituir humanos..."
            },
            {
                texto: "Auxiliar e melhorar tarefas humanas",
                afirmacao: "Você defende que a IA deve ser uma ferramenta de apoio..."
            }
        ]
    },
    {
        enunciado: "Qual área da IA é responsável por reconhecer imagens?",
        alternativas: [
            {
                texto: "Visão Computacional",
                afirmacao: "Você entende a importância da visão computacional..."
            },
            {
                texto: "Processamento de Linguagem Natural",
                afirmacao: "Você prefere focar em linguagem natural..."
            }
        ]
    },
    {
        enunciado: "O que é aprendizado de máquina (Machine Learning)?",
        alternativas: [
            {
                texto: "Programas que aprendem com dados",
                afirmacao: "Você valoriza o aprendizado baseado em dados..."
            },
            {
                texto: "Robôs que executam tarefas fixas",
                afirmacao: "Você prefere sistemas com regras fixas..."
            }
        ]
    },
    {
        enunciado: "Qual é uma aplicação comum da IA no dia a dia?",
        alternativas: [
            {
                texto: "Assistentes virtuais (Siri, Alexa)",
                afirmacao: "Você utiliza assistentes virtuais com frequência..."
            },
            {
                texto: "Calculadoras básicas",
                afirmacao: "Você prefere ferramentas mais simples..."
            }
        ]
    },
    {
        enunciado: "Como a IA pode impactar o mercado de trabalho?",
        alternativas: [
            {
                texto: "Criando novas oportunidades",
                afirmacao: "Você é otimista sobre o futuro da IA no trabalho..."
            },
            {
                texto: "Substituindo todos os empregos",
                afirmacao: "Você tem preocupações sobre a automação..."
            }
        ]
    }
];

// ==================== ELEMENTOS HTML ====================

const caixaPrincipal = document.querySelector("#caixaPrincipal");
const caixaDePerguntas = document.querySelector("#caixaDePerguntas");
const caixaDeAlternativas = document.querySelector("#caixaDeAlternativas");
const caixaDeResultado = document.querySelector("#caixaDeResultado");

// ==================== VARIÁVEIS DE CONTROLE ====================

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

// ==================== FUNÇÕES PRINCIPAIS ====================

function mostraPergunta() {
    // Verifica se já respondeu todas as perguntas
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    
    // Limpa alternativas anteriores
    caixaDeAlternativas.textContent = "";
    
    // Busca a pergunta atual
    perguntaAtual = perguntas[atual];
    caixaDePerguntas.textContent = perguntaAtual.enunciado;
    
    // Mostra as alternativas
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaDeAlternativas.appendChild(botao);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    // Adiciona a afirmação à história
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    
    // Avança para próxima pergunta
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaDePerguntas.textContent = "🎉 Missão Concluída!";
    caixaDeAlternativas.textContent = "";
    caixaDeResultado.textContent = historiaFinal || "Você completou a missão!";
}

// ==================== INICIALIZAÇÃO ====================

// Inicia o quiz com a primeira pergunta
mostraPergunta();