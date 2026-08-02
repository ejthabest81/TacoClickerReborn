/* ============================
   LOGIN / SIGN UP / GUEST
   ============================ */

const savedUser = localStorage.getItem("tacoUser");
const savedGuest = localStorage.getItem("guestMode");

// If no user and no guest → show login screen
if (!savedUser && !savedGuest) {
    document.getElementById("game").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
} else {
    if (savedUser) {
        showWelcome(savedUser);
    } else if (savedGuest) {
        startGuestMode();
    }
}

// SIGN IN (existing user)
function login() {
    const username = document.getElementById("usernameInput").value.trim();
    if (username !== "") {
        localStorage.setItem("tacoUser", username);
        localStorage.removeItem("guestMode");
        showWelcome(username);
    }
}

// SIGN UP (new user)
function signup() {
    const username = document.getElementById("usernameInput").value.trim();
    if (username !== "") {
        localStorage.setItem("tacoUser", username);
        localStorage.removeItem("guestMode");
        showWelcome(username);
    }
}

// GUEST MODE
function guest() {
    localStorage.setItem("guestMode", "true");
    localStorage.removeItem("tacoUser");
    startGuestMode();
}

function startGuestMode() {
    document.getElementById("welcomeMsg").innerText =
        "Playing as Guest — tacos will NOT save!";
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("game").style.display = "block";
}

function showWelcome(name) {
    document.getElementById("welcomeMsg").innerText = "Welcome, " + name + "!";
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("game").style.display = "block";
}


/* ============================
   GAME VARIABLES
   ============================ */

let tacos = 0;
let tacosPerClick = 1;
let tacosPerSecond = 0;


/* ============================
   ELEMENTS
   ============================ */

const tacoDisplay = document.getElementById("tacos");
const tpsDisplay = document.getElementById("tps");

const tacoBtn = document.getElementById("tacoBtn");
const crunchSound = document.getElementById("crunchSound");

const tacoImg = document.getElementById("tacoImg");

const upgrade1 = document.getElementById("upgrade1");
const upgrade2 = document.getElementById("upgrade2");
const upgrade3 = document.getElementById("upgrade3");
const upgrade4 = document.getElementById("upgrade4");
const upgrade5 = document.getElementById("upgrade5");

const yourScore = document.getElementById("yourScore");


/* ============================
   UPGRADE COSTS
   ============================ */

let upgrade1Cost = 20;
let upgrade2Cost = 100;
let upgrade3Cost = 250;
let upgrade4Cost = 500;
let upgrade5Cost = 2000;


/* ============================
   EMOJI SKINS
   ============================ */

const savedSkin = localStorage.getItem("tacoSkin");
if (savedSkin) {
    tacoImg.innerText = savedSkin;
} else {
    tacoImg.innerText = "🌮";
}

function setSkin(emoji) {
    tacoImg.innerText = emoji;
    localStorage.setItem("tacoSkin", emoji);
}


/* ============================
   CLICK + SOUND
   ============================ */

tacoBtn.onclick = () => {
    tacos += tacosPerClick;
    updateDisplay();

    crunchSound.currentTime = 0;
    crunchSound.play();
};


/* ============================
   UPGRADE BUTTONS
   ============================ */

upgrade1.onclick = () => {
    if (tacos >= upgrade1Cost) {
        tacos -= upgrade1Cost;
        tacosPerClick++;
        upgrade1Cost = Math.floor(upgrade1Cost * 1.5);
        document.getElementById("u1cost").innerText = upgrade1Cost;
        updateDisplay();
    }
};

upgrade2.onclick = () => {
    if (tacos >= upgrade2Cost) {
        tacos -= upgrade2Cost;
        tacosPerSecond++;
        upgrade2Cost = Math.floor(upgrade2Cost * 1.8);
        document.getElementById("u2cost").innerText = upgrade2Cost;
        updateDisplay();
    }
};

upgrade3.onclick = () => {
    if (tacos >= upgrade3Cost) {
        tacos -= upgrade3Cost;
        tacosPerClick += 2;
        upgrade3Cost = Math.floor(upgrade3Cost * 1.6);
        document.getElementById("u3cost").innerText = upgrade3Cost;
        updateDisplay();
    }
};

upgrade4.onclick = () => {
    if (tacos >= upgrade4Cost) {
        tacos -= upgrade4Cost;
        tacosPerSecond += 5;
        upgrade4Cost = Math.floor(upgrade4Cost * 1.7);
        document.getElementById("u4cost").innerText = upgrade4Cost;
        updateDisplay();
    }
};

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


/* ============================
   AUTO TACOS
   ============================ */

setInterval(() => {
    tacos += tacosPerSecond;
    updateDisplay();
}, 1000);


/* ============================
   UPDATE DISPLAY
   ============================ */

function updateDisplay() {
    tacoDisplay.innerText = tacos;
    tpsDisplay.innerText = tacosPerSecond;
    yourScore.innerText = tacos;
}
