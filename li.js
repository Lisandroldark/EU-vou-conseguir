// ======== Efeito de digitação no primeiro h1 ========
const title = document.querySelector("main h1");
const originalText = title.innerText;
title.innerText = "";
let index = 0;

function typeEffect() {
    if (index < originalText.length) {
        title.innerText += originalText.charAt(index);
        index++;
        setTimeout(typeEffect, 60);
    }
}
typeEffect();


// ======== Frases motivacionais automáticas =========
const frases = [
    "VOCÊ VAI CONSEGUIR!",
    "NADA PODE TE PARAR!",
    "VOCÊ É MAIS FORTE DO QUE PENSA!",
    "NÃO EXISTE IMPOSSÍVEL PRA VOCÊ!",
    "SEU FUTURO VAI SER GRANDIOSO!",
    "VOCÊ VAI DOMINAR CSS, JS E MUITO MAIS!",
    "O MUNDO É SEU!"
];

function fraseAleatoria() {
    return frases[Math.floor(Math.random() * frases.length)];
}


// ======== Criar botão de motivação ========
const botao = document.createElement("button");
botao.innerText = "🔥 Me Motive!";
botao.style.position = "fixed";
botao.style.bottom = "20px";
botao.style.right = "20px";
botao.style.padding = "15px 22px";
botao.style.fontSize = "16px";
botao.style.fontWeight = "bold";
botao.style.border = "none";
botao.style.borderRadius = "10px";
botao.style.background = "linear-gradient(45deg, #ff8800, #ff2200)";
botao.style.color = "white";
botao.style.cursor = "pointer";
botao.style.boxShadow = "0 0 15px rgba(255, 120, 0, 0.7)";
botao.style.transition = "0.2s";
document.body.appendChild(botao);

botao.addEventListener("mouseover", () => {
    botao.style.transform = "scale(1.1)";
});
botao.addEventListener("mouseout", () => {
    botao.style.transform = "scale(1)";
});


// ======== Caixa motivacional que aparece ========
botao.addEventListener("click", () => {
    const caixa = document.createElement("div");
    caixa.innerText = fraseAleatoria();
    
    caixa.style.position = "fixed";
    caixa.style.top = "50%";
    caixa.style.left = "50%";
    caixa.style.transform = "translate(-50%, -50%)";
    caixa.style.background = "rgba(255, 255, 255, 0.15)";
    caixa.style.padding = "25px 40px";
    caixa.style.borderRadius = "15px";
    caixa.style.backdropFilter = "blur(10px)";
    caixa.style.color = "white";
    caixa.style.fontSize = "28px";
    caixa.style.fontWeight = "800";
    caixa.style.textAlign = "center";
    caixa.style.boxShadow = "0 0 25px rgba(255, 255, 255, 0.3)";
    caixa.style.animation = "fadeIn 0.4s ease";

    document.body.appendChild(caixa);

    setTimeout(() => {
        caixa.style.opacity = "0";
        caixa.style.transition = "0.5s";
        setTimeout(() => caixa.remove(), 500);
    }, 2000);
});


// ======
