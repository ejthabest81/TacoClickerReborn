let tacos = 0;
let tacosPerClick = 1;
let tacosPerSecond = 0;

const tacoDisplay = document.getElementById("tacos");
const tpsDisplay = document.getElementById("tps");

const tacoBtn = document.getElementById("tacoBtn");

const upgrade1 = document.getElementById("upgrade1");
const upgrade2 = document.getElementById("upgrade2");

let upgrade1Cost = 20;
let upgrade2Cost = 100;

// Click taco
tacoBtn.addEventListener("click", () => {
    tacos += tacosPerClick;
    updateDisplay();
});

// Upgrade 1: +1 per click
upgrade1.addEventListener("click", () => {
    if (tacos >= upgrade1Cost) {
        tacos -= upgrade1Cost;
        tacosPerClick++;
        upgrade1Cost = Math.floor(upgrade1Cost * 1.5);
        document.getElementById("u1cost").innerText = upgrade1Cost;
        updateDisplay();
    }
});

// Upgrade 2: Auto Taco (TPS)
upgrade2.addEventListener("click", () => {
    if (tacos >= upgrade2Cost) {
        tacos -= upgrade2Cost;
        tacosPerSecond++;
        upgrade2Cost = Math.floor(upgrade2Cost * 1.8);
        document.getElementById("u2cost").innerText = upgrade2Cost;
        updateDisplay();
    }
});

// Auto tacos every second
setInterval(() => {
    tacos += tacosPerSecond;
    updateDisplay();
}, 1000);

function updateDisplay() {
    tacoDisplay.innerText = tacos;
    tpsDisplay.innerText = tacosPerSecond;
}
