// =========================
// Filter & Sort Functionality
// =========================

// Grab buttons and list items
const buttons = document.querySelectorAll(".filters button");
const items = document.querySelectorAll("#item-list li");

// Filter items based on button click
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    items.forEach(item => {
      if (filter === "all" || item.dataset.category === filter) {
        item.style.display = "list-item";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Sort list alphabetically by the <strong> name
function sortListAlphabetically() {
  const list = document.getElementById("item-list");
  const itemsArray = Array.from(list.querySelectorAll("li"));

  itemsArray.sort((a, b) => {
    const nameA = a.querySelector("strong").textContent.toUpperCase();
    const nameB = b.querySelector("strong").textContent.toUpperCase();
    return nameA.localeCompare(nameB);
  });

  itemsArray.forEach(item => list.appendChild(item));
}

// =========================
// PDF Links Styling
// =========================

// Make PDF links adopt heading-red on hover
function stylePdfLinks() {
  const pdfLinks = document.querySelectorAll("a.pdf");
  pdfLinks.forEach(link => {
    link.addEventListener("mouseover", () => {
      link.style.color = "#8b2f2f"; // heading red
    });
    link.addEventListener("mouseout", () => {
      link.style.color = "#ffe8c4"; // default parchment
    });
  });
}

// =========================
// Initialize Page
// =========================
// Grab all <li> elements
const list = document.getElementById("item-list");
const itemsArray = Array.from(list.querySelectorAll("li"));

// Sort by date in the nested span (chronological: oldest first)
itemsArray.sort((a, b) => {
  const dateA = a.querySelector(".date-display").dataset.date;
  const dateB = b.querySelector(".date-display").dataset.date;

  return new Date(dateA) - new Date(dateB); // oldest first
});

// Reattach items in sorted order
itemsArray.forEach(item => list.appendChild(item));

// Optional: display the date visibly in the span
itemsArray.forEach(item => {
  const span = item.querySelector(".date-display");
  span.textContent = span.dataset.date;
});
