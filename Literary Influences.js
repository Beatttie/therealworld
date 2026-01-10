// Grab all filter buttons and list items
const buttons = document.querySelectorAll(".filters button");
const items = document.querySelectorAll("#item-list li");

// Add click event to each filter button
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter; // get category to filter by

    items.forEach(item => {
      if (filter === "all" || item.dataset.category === filter) {
        item.style.display = "list-item"; // show item
      } else {
        item.style.display = "none";      // hide item
      }
    });
  });
});

// Function to sort the list alphabetically by the <strong> text
function sortListAlphabetically() {
  const list = document.getElementById("item-list");
  const itemsArray = Array.from(list.querySelectorAll("li"));

  itemsArray.sort((a, b) => {
    const nameA = a.querySelector("strong").textContent.toUpperCase();
    const nameB = b.querySelector("strong").textContent.toUpperCase();
    return nameA.localeCompare(nameB);
  });

  // Reattach sorted items to the list
  itemsArray.forEach(item => list.appendChild(item));
}

// Run sorting when the page loads
window.addEventListener("DOMContentLoaded", () => {
  sortListAlphabetically();
});
