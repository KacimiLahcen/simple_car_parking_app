const addBtn = document.getElementById("addBtn");
const pendingContainer = document.getElementById("pendingContainer");
const pendingText = document.querySelector(".pending");
const parkingPlaces = document.querySelectorAll(".parkingPlace");

const carForm = document.getElementById("carForm");
const carNameInput = document.getElementById("carName");
const carNumberInput = document.getElementById("carNumber");
const saveCarBtn = document.getElementById("saveCarBtn");
const closeFormBtn = document.getElementById("closeFormBtn");

let carIdCounter = 0;

// Show form
addBtn.addEventListener("click", () => {
    carForm.classList.remove("hidden");
    addBtn.classList.add("hidden");
});

// Close form
closeFormBtn.addEventListener("click", () => {
    carForm.classList.add("hidden");
    addBtn.classList.remove("hidden");
});

// Save new car
saveCarBtn.addEventListener("click", () => {
    const name = carNameInput.value.trim();
    const number = carNumberInput.value.trim();

    if (name === "" || number === "") {
        alert("Please fill all inputs!");
        return;
    }

    carIdCounter++;

    const car = document.createElement("div");
    car.classList.add("car");
    car.id = "car-" + carIdCounter;

    car.innerHTML = `
        <strong>${name}</strong>
        <span style="color: green">${number}</span>
    `;

    pendingContainer.appendChild(car);
    updatePendingText();

    // Clear inputs & close popup
    carNameInput.value = "";
    carNumberInput.value = "";
    carForm.classList.add("hidden");
    
    addBtn.classList.remove("hidden");
});

//partie de parking par click;
parkingPlaces.forEach(place => {
    place.addEventListener("click", () => {

        // If place has car already
        if (place.children.length > 0) {
            alert("This parking place is already occupied!");
            return;
        }

        // Get the first car waiting
        const firstCar = pendingContainer.querySelector(".car");

        if (!firstCar) {
            alert("No cars available!");
            return;
        }

        // Move car into this parking place
        place.appendChild(firstCar);
        place.classList.add("occupied");

        updatePendingText();
    });
});

// Update "No cars" text
function updatePendingText() {
    pendingText.style.display =
        pendingContainer.children.length > 0 ? "none" : "block";
}
