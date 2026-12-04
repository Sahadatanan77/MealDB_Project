const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const mealContainer = document.getElementById("meal-container");
const statusMessage = document.getElementById("status-message");
const resultsTitle = document.getElementById("results-title");
const resultCount = document.getElementById("result-count");

// Search meals by name using TheMealDB API.
async function searchMeals(mealName) {
  const searchTerm = mealName.trim();

  if (!searchTerm) {
    statusMessage.textContent = "Please enter a meal name.";
    statusMessage.className = "status-message error";
    return;
  }

  mealContainer.innerHTML = "";
  statusMessage.textContent = "Searching for meals...";
  statusMessage.className = "status-message";
  resultsTitle.textContent = `Results for "${searchTerm}"`;
  resultCount.textContent = "Loading...";

  try {
    const apiURL = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`;
    const response = await fetch(apiURL);

    if (!response.ok) {
      throw new Error("Could not connect to the meal service.");
    }

    const data = await response.json();
    const meals = data.meals ? data.meals.slice(0, 5) : [];

    if (meals.length === 0) {
      statusMessage.textContent = "No meals found. Try another search, such as chicken or pasta.";
      statusMessage.className = "status-message";
      resultCount.textContent = "0 results";
      return;
    }

    statusMessage.textContent = "";
    resultCount.textContent = `${meals.length} result${meals.length === 1 ? "" : "s"}`;
    displayMeals(meals);
  } catch (error) {
    statusMessage.textContent = "Something went wrong. Please check your internet connection and try again.";
    statusMessage.className = "status-message error";
    resultCount.textContent = "Search failed";
    console.error(error);
  }
}

// Display no more than five meals, including their MealDB images.
function displayMeals(meals) {
  mealContainer.innerHTML = meals.map((meal) => `
    <article class="meal-card">
      <img
        src="${meal.strMealThumb}"
        alt="${escapeHTML(meal.strMeal)}"
        loading="lazy"
      >
      <div class="meal-info">
        <h3>${escapeHTML(meal.strMeal)}</h3>
        <p class="meal-meta">
          ${escapeHTML(meal.strCategory || "Meal")}
          ${meal.strArea ? ` · ${escapeHTML(meal.strArea)}` : ""}
        </p>
      </div>
    </article>
  `).join("");
}

// Escape text before placing API values into HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchMeals(searchInput.value);
});

// Load a sample search when the page first opens.
searchInput.value = "chicken";
searchMeals("chicken");
