const ALLERGENS = [
  "Wheat",
  "Soy/Soybeans",
  "Dairy",
  "Tree Nuts",
  "Peanuts",
  "Shellfish",
  "Fish",
  "Eggs",
  "Sesame",
  "Allium",
  "Gluten",
  "Nightshade"
];

const MENU_ITEMS = [
  { category: "DIPS & SPREADS", name: "Black Bean Hummus", allergens: ["Wheat", "Dairy", "Peanuts", "Sesame", "Allium", "Gluten", "Nightshade"] },
  { category: "DIPS & SPREADS", name: "Tzatziki", allergens: ["Wheat", "Dairy", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "DIPS & SPREADS", name: "Chilled Mediterranean Spinach Dip", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Tree Nuts", "Eggs", "Allium", "Gluten", "Nightshade"] },

  { category: "SNACKS & VEGGIES", name: "Street Corn", allergens: ["Soy/Soybeans", "Dairy", "Eggs", "Allium", "Nightshade"] },
  { category: "SNACKS & VEGGIES", name: "Crispy Brussels Sprouts", allergens: ["Wheat", "Soy/Soybeans", "Shellfish", "Fish", "Sesame", "Allium", "Gluten"] },
  { category: "SNACKS & VEGGIES", name: "Jamon Serrano Croquetas", allergens: ["Wheat", "Dairy", "Shellfish", "Fish", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "SNACKS & VEGGIES", name: "Brick Oven Roasted Sweet Potatoes", allergens: ["Dairy", "Tree Nuts", "Allium", "Nightshade"] },
  { category: "SNACKS & VEGGIES", name: "Chilled Chili Udon Noodles", allergens: ["Wheat", "Soy/Soybeans", "Sesame", "Allium", "Gluten", "Nightshade"] },
  { category: "SNACKS & VEGGIES", name: "Marinated Cucumbers", allergens: ["Soy/Soybeans", "Sesame", "Allium", "Gluten", "Nightshade"] },
  { category: "SNACKS & VEGGIES", name: "Mandarin Orange Salad", allergens: ["Wheat", "Soy/Soybeans", "Peanuts", "Sesame", "Allium", "Gluten", "Nightshade"] },

  { category: "TACOS & SLIDERS", name: "Cuban Sliders", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "TACOS & SLIDERS", name: "Pibli Style Cauliflower Tacos", allergens: ["Dairy", "Shellfish", "Fish", "Allium", "Nightshade"] },
  { category: "TACOS & SLIDERS", name: "Baja Fish Tacos", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Shellfish", "Fish", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "TACOS & SLIDERS", name: "Guajillo-Roasted Mushroom Tacos", allergens: ["Soy/Soybeans", "Dairy", "Allium", "Nightshade"] },
  { category: "TACOS & SLIDERS", name: "Chicken Chorizo Sliders", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "TACOS & SLIDERS", name: "Duck Confit Sliders", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Fish", "Eggs", "Sesame", "Allium", "Gluten", "Nightshade"] },

  { category: "MEATS & SEAFOOD", name: "Dynamite Shrimp", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Shellfish", "Fish", "Eggs", "Sesame", "Allium", "Gluten", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Butter Chicken Tikka Masala", allergens: ["Dairy", "Allium", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Garlic-Maple Chicken Wings", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Shellfish", "Fish", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Smoked Thai Spare Ribs", allergens: ["Wheat", "Soy/Soybeans", "Fish", "Allium", "Gluten", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Jerk Chicken Skewers", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Allium", "Gluten", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Sesame Steak Skewers", allergens: ["Wheat", "Soy/Soybeans", "Eggs", "Sesame", "Allium", "Gluten", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Spiced Alligator Bites", allergens: ["Wheat", "Soy/Soybeans", "Shellfish", "Fish", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Cajun Chicken Egg Rolls", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Shellfish", "Fish", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "MEATS & SEAFOOD", name: "Duck Confit Salad", allergens: ["Wheat", "Dairy", "Tree Nuts", "Fish", "Eggs", "Allium", "Gluten", "Nightshade"] },

  { category: "BRICK OVEN THIN CRUST PIZZA", name: "Pepperoni Pizza", allergens: ["Wheat", "Dairy", "Allium", "Gluten"] },
  { category: "BRICK OVEN THIN CRUST PIZZA", name: "Cubano Pizza", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "BRICK OVEN THIN CRUST PIZZA", name: "Street Corn Pizza", allergens: ["Wheat", "Dairy", "Eggs", "Gluten", "Nightshade"] },
  { category: "BRICK OVEN THIN CRUST PIZZA", name: "Cajun Chicken Pizza", allergens: ["Wheat", "Soy/Soybeans", "Dairy", "Fish", "Eggs", "Allium", "Gluten", "Nightshade"] },
  { category: "BRICK OVEN THIN CRUST PIZZA", name: "Sausage & Peppers Pizza", allergens: ["Wheat", "Dairy", "Allium", "Gluten", "Nightshade"] },
  { category: "BRICK OVEN THIN CRUST PIZZA", name: "Tex Mex Taco Pizza", allergens: ["Wheat", "Dairy", "Allium", "Gluten", "Nightshade"] },
  { category: "BRICK OVEN THIN CRUST PIZZA", name: "Mushroom Pizza", allergens: ["Wheat", "Dairy", "Allium", "Gluten", "Nightshade"] },

  { category: "SWEETS", name: "Triple Chocolate Cake Pops", allergens: ["Wheat", "Dairy", "Eggs", "Gluten"] },
  { category: "SWEETS", name: "Warm Guava Bread Pudding", allergens: ["Wheat", "Dairy", "Tree Nuts", "Eggs", "Gluten"] },
  { category: "SWEETS", name: "Coconut Mango Parfait", allergens: ["Dairy", "Tree Nuts"] },
  { category: "SWEETS", name: "Flourless Chocolate Cake", allergens: ["Dairy", "Tree Nuts", "Eggs", "Nightshade"] }
];

const state = {
  selectedAllergens: [],
  query: ""
};

const elements = {
  buttons: document.getElementById("allergen-buttons"),
  selectedAllergen: document.getElementById("selected-allergen"),
  selectedNote: document.getElementById("selected-note"),
  itemTotal: document.getElementById("item-total"),
  search: document.getElementById("menu-search"),
  reset: document.getElementById("reset-button"),
  containsCount: document.getElementById("contains-count"),
  freeCount: document.getElementById("free-count"),
  containsCountSmall: document.getElementById("contains-count-small"),
  freeCountSmall: document.getElementById("free-count-small"),
  containsList: document.getElementById("contains-list"),
  freeList: document.getElementById("free-list"),
  stickyResultsBar: document.getElementById("sticky-results-bar"),
  viewResultsButton: document.getElementById("view-results-button"),
  selectedCountLabel: document.getElementById("selected-count-label")
};

function init() {
  elements.itemTotal.textContent = `${MENU_ITEMS.length} menu items`;
  renderButtons();
  bindEvents();
  render();
}

function renderButtons() {
  elements.buttons.innerHTML = "";

  ALLERGENS.forEach((allergen) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "allergen-button";
    button.dataset.allergen = allergen;
    button.setAttribute("aria-pressed", state.selectedAllergens.includes(allergen) ? "true" : "false");
    button.textContent = allergen;
    button.addEventListener("click", () => {
      toggleAllergen(allergen);
      render();
    });
    elements.buttons.appendChild(button);
  });
}

function bindEvents() {
  elements.search.addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    render();
  });

  elements.reset.addEventListener("click", () => {
    state.selectedAllergens = [];
    state.query = "";
    elements.search.value = "";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  elements.viewResultsButton.addEventListener("click", () => {
    document.getElementById("results-heading").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function toggleAllergen(allergen) {
  if (state.selectedAllergens.includes(allergen)) {
    state.selectedAllergens = state.selectedAllergens.filter((item) => item !== allergen);
  } else {
    state.selectedAllergens = [...state.selectedAllergens, allergen];
  }
}

function render() {
  updateActiveButtons();
  updateStickyResultsBar();

  const filteredItems = MENU_ITEMS.filter((item) => {
    if (!state.query) return true;
    return (
      item.name.toLowerCase().includes(state.query) ||
      item.category.toLowerCase().includes(state.query)
    );
  });

  const selected = state.selectedAllergens;
  const selectedLabel = formatSelectedAllergens(selected);

  const contains = selected.length
    ? filteredItems.filter((item) => selected.some((allergen) => item.allergens.includes(allergen)))
    : [];

  const free = selected.length
    ? filteredItems.filter((item) => selected.every((allergen) => !item.allergens.includes(allergen)))
    : filteredItems;

  elements.selectedAllergen.textContent = selectedLabel;

  if (!selected.length) {
    elements.selectedNote.textContent = state.query
      ? `No allergens selected. Showing search results for “${state.query}”.`
      : "Select one or more allergens to begin.";
  } else {
    elements.selectedNote.textContent = state.query
      ? `Showing ${selectedLabel} results matching “${state.query}”`
      : `Showing ${selectedLabel} results`;
  }

  updateCount(elements.containsCount, contains.length);
  updateCount(elements.freeCount, free.length);
  elements.containsCountSmall.textContent = contains.length;
  elements.freeCountSmall.textContent = free.length;

  renderGroupedItems(
    elements.containsList,
    contains,
    "Contains",
    selected.length ? "No matching items contain the selected allergen(s)." : "Select one or more allergens to see items that contain them."
  );

  renderGroupedItems(
    elements.freeList,
    free,
    "Clear",
    selected.length ? "No matching items are listed without the selected allergen(s)." : "Select one or more allergens to see items that do not contain them."
  );
}

function updateStickyResultsBar() {
  const count = state.selectedAllergens.length;

  if (!count) {
    elements.stickyResultsBar.classList.remove("visible");
    elements.selectedCountLabel.textContent = "No allergens selected";
    return;
  }

  elements.stickyResultsBar.classList.add("visible");
  elements.selectedCountLabel.textContent = `${count} allergen${count === 1 ? "" : "s"} selected`;
}

function updateActiveButtons() {
  document.querySelectorAll(".allergen-button").forEach((button) => {
    const active = state.selectedAllergens.includes(button.dataset.allergen);
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function formatSelectedAllergens(selected) {
  if (!selected.length) return "None selected";
  if (selected.length <= 2) return selected.join(" + ");
  return `${selected.slice(0, 2).join(" + ")} + ${selected.length - 2} more`;
}

function updateCount(element, count) {
  element.textContent = count;
}

function renderGroupedItems(container, items, badgeText, emptyText) {
  container.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = emptyText;
    container.appendChild(empty);
    return;
  }

  const grouped = groupByCategory(items);

  Object.keys(grouped).forEach((category) => {
    const group = document.createElement("section");
    group.className = "category-group";
    group.setAttribute("aria-label", category);

    const header = document.createElement("div");
    header.className = "category-header";

    const title = document.createElement("h4");
    title.className = "category-title";
    title.textContent = category;

    const count = document.createElement("span");
    count.className = "category-count";
    count.textContent = `${grouped[category].length} item${grouped[category].length === 1 ? "" : "s"}`;

    const list = document.createElement("ul");
    list.className = "item-list";

    grouped[category]
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((item) => {
        const row = document.createElement("li");
        row.className = "item-row";

        const name = document.createElement("span");
        name.className = "item-name";
        name.textContent = item.name;

        const badge = document.createElement("span");
        badge.className = "item-badge";
        badge.textContent = badgeText;

        row.appendChild(name);
        row.appendChild(badge);
        list.appendChild(row);
      });

    header.appendChild(title);
    header.appendChild(count);
    group.appendChild(header);
    group.appendChild(list);
    container.appendChild(group);
  });
}

function groupByCategory(items) {
  return items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

init();
