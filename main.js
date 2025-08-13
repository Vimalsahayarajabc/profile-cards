import { createProfileCard } from "./cardModule.js";

const addProfileBtn = document.getElementById("addProfileBtn");
const cardContainer = document.getElementById("cardContainer");

addProfileBtn.addEventListener("click", () => {
  const name = prompt("Enter Name:");
  const role = prompt("Enter Role:");

  if (name && role) {
    const newCard = createProfileCard(name, role);
    cardContainer.appendChild(newCard);
  }
});
