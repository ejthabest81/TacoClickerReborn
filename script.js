let tacos = 0;
let tacosPerClick = 1;
let tacosPerSecond = 0;

// Displays
const tacoDisplay = document.getElementById("tacos");
const tpsDisplay = document.getElementById("tps");

// Buttons
const tacoBtn = document.getElementById("tacoBtn");

const upgrade1 = document.getElementById("upgrade1");
const upgrade2 = document.getElementById("upgrade2");
const upgrade3 = document.getElementById("upgrade3");
const upgrade4 = document.getElementById("upgrade4");
const upgrade5 = document.getElementById("upgrade5");

// Costs
let upgrade1Cost = 20;
let upgrade2Cost = 100;
let upgrade3Cost = 250;
let upgrade4Cost = 500;
let upgrade5Cost = 2000;

// INSTANT CLICK FIX
tacoBtn.onclick = () => {
    tacos += tacosPerClick;
    tacoDisplay.innerText = tacos;
};

// Upgrade 1: +1 per click
upgrade1.onclick = () => {
    if (tacos >= upgrade1Cost) {
        tacos -= upgrade1Cost;
        tacosPerClick++;
        upgrade1Cost = Math.floor(upgrade1Cost * 1.5);
        document.getElementById("u1cost").innerText = upgrade1Cost;
        updateDisplay();
    }
};

// Upgrade 2: Auto Taco (1 TPS)
upgrade2.onclick = () => {
    if (tacos >= upgrade2Cost) {
        tacos -= upgrade2Cost;
        tacosPerSecond++;
        upgrade2Cost = Math.floor(upgrade2Cost * 1.8);
        document.getElementById("u2cost").innerText = upgrade2Cost;
        updateDisplay();
    }
};

// Upgrade 3: Double Click (+2)
upgrade3.onclick = () => {
    if (tacos >= upgrade3Cost) {
        tacos -= upgrade3Cost;
        tacosPerClick += 2;
        upgrade3Cost = Math.floor(upgrade3Cost * 1.6);
        document.getElementById("u3cost").innerText = upgrade3Cost;
        updateDisplay();
    }
};

// Upgrade 4: Super Auto Taco (+5 TPS)
upgrade4.onclick = () => {
    if (tacos >= upgrade4Cost) {
        tacos -= upgrade4Cost;
        tacosPerSecond += 5;
        upgrade4Cost = Math.floor(upgrade4Cost * 1.7);
        document.getElementById("u4cost").innerText = upgrade4Cost;
        updateDisplay();
    }
};

// Upgrade 5: Golden Taco (x2 everything)
upgrade5.onclick = () => {
    if (tacos >= upgrade5Cost) {
        tacos -= upgrade5Cost;
        tacosPerClick *= 2;
        tacosPerSecond *= 2;
        upgrade5Cost = Math.floor(upgrade5Cost * 2.2);
        document.getElementById("u5cost").innerText = upgrade5Cost;
        updateDisplay();
    }
};

// Auto tacos every second
setInterval(() => {
    tacos += tacosPerSecond;
    updateDisplay();
}, 1000);

// Update display
function updateDisplay() {
    tacoDisplay.innerText = tacos;
    tpsDisplay.innerText = tacosPerSecond;
}
