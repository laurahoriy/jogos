const numero = document.getElementById("numero");
const btn = document.getElementById("btn");
const jogos = ["COD", "VALORANT", "LOL", "CLASH", "ROBLOX"];

btn.addEventListener("click", () => {
    numero.textContent = jogos[2];
    numero.style.fontSize = "300px";
});