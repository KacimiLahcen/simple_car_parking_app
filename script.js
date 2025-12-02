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


addBtn.addEventListener("click", () => {
    carForm.classList.remove("hidden");
    addBtn.classList.add("hidden");
});

//fermer
closeFormBtn.addEventListener("click", () => {
    carForm.classList.add("hidden");
    addBtn.classList.remove("hidden");
});

//enrgstrer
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
    car.setAttribute("draggable", "true");
    car.id = "car-" + carIdCounter;

    car.innerHTML = `
        <strong>${name}</strong> <>
        <span style="color: green ">${number}</span>
    `;

    addDragEvents(car);

    pendingContainer.appendChild(car);
    updatePendingText();

    // Clear inputs and close popup
    carNameInput.value = "";
    carNumberInput.value = "";
    carForm.classList.add("hidden");
});

















// Add drag functionality
// function addDragEvents(car) {
//     car.addEventListener("dragstart", (e) => {
//         e.dataTransfer.setData("text/plain", car.id);
//         car.classList.add("dragging");
//     });

//     car.addEventListener("dragend", () => {
//         car.classList.remove("dragging");
//     });
// }

// Parking places logic
// parkingPlaces.forEach(place => {
//     place.addEventListener("dragover", (e) => {
//         e.preventDefault();
//         place.classList.add("highlight");
//     });

//     place.addEventListener("dragleave", () => {
//         place.classList.remove("highlight");
//     });

//     place.addEventListener("drop", (e) => {
//         e.preventDefault();
//         place.classList.remove("highlight");

//         if (place.children.length > 0) {
//             alert("This parking place is already occupied!");
//             return;
//         }

//         const draggedCar = document.querySelector(".dragging");
//         if (draggedCar) {
//             place.appendChild(draggedCar);
//             place.classList.add("occupied");
//         }

//         updatePendingText();
//     });
// });

// // Update "No cars" text
// function updatePendingText() {
//     pendingText.style.display =
//         pendingContainer.children.length > 0 ? "none" : "block";
// }
