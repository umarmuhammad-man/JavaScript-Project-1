const userName = "Muhammad Umar";

// Change heading color
document.querySelectorAll(".colorBtn").forEach(btn => {
    btn.addEventListener("click", () => {
        heading.style.color = btn.dataset.color;
    });
});

// Reset heading color
resetColor.onclick = () => {
    heading.style.color = "white";
};

// Show name
showName.onclick = () => {
    myName.innerText = userName;
};

// Clear name
clearName.onclick = () => {
    myName.innerText = "_____";
};

// Bulb ON
on.onclick = () => {
    bulb1.src = "https://www.w3schools.com/html/pic_bulbon.gif";
    document.body.classList.remove("bg-dark", "text-white");
    document.body.classList.add("bg-light", "text-dark");
};

// Bulb OFF
off.onclick = () => {
    bulb1.src = "https://www.w3schools.com/html/pic_bulboff.gif";
    document.body.classList.remove("bg-light", "text-dark");
    document.body.classList.add("bg-dark", "text-white");
};

// Welcome alert
alert("Hello! My name is Muhammad Umar 😊");




const toggleBtn = document.getElementById("toggleBulb");
const bulb = document.getElementById("bulb2");

let isOn = false;

toggleBtn.onclick = () => {
    if (!isOn) {
        bulb.src = "https://www.w3schools.com/html/pic_bulbon.gif";
        toggleBtn.innerText = "Turn OFF";
        document.body.classList.add("bg-light", "text-dark");
        document.body.classList.remove("bg-dark", "text-white");
        isOn = true;
    } else {
        bulb.src = "https://www.w3schools.com/html/pic_bulboff.gif";
        toggleBtn.innerText = "Turn ON";
        document.body.classList.add("bg-dark", "text-white");
        document.body.classList.remove("bg-light", "text-dark");
        isOn = false;
    }
};

