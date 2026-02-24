const numero = document.getElementById("numero");
const btn = document.getElementById("btn");
const emoji = ["😀", "😂", "😍", "😎", "🤔", "🙈", "👻", "💩", "🎉", "🚀"];

btn.addEventListener("click", () => {
    numero.textContent = emoji[Math.floor(Math.random() * 8)];
    numero.style.fontSize = "300px";
    clearInterval(auto);
});


setInterval(() => {
    numero.textContent = emoji[Math.floor(Math.random() * 8)];
    numero.style.fontSize = "300px";
}, 1000);

