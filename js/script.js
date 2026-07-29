const btn = document.getElementById("try_another_btn");
const recipeImg = document.getElementById("recipe-img");
const ratingAvg = document.getElementById("rating-avg");
const reviews = document.getElementById("reviews");
const prepTime = document.getElementById("prepTime");
const cookTime = document.getElementById("cookTime");
const servings = document.getElementById("servings");
const difficulty = document.getElementById("difficulty");
const region = document.getElementById("region");
const recipeTitle = document.getElementById("name");
const desc = document.getElementById("desc");
const calories = document.getElementById("calories");
const protein = document.getElementById("protein");
const carbohydrates = document.getElementById("carbohydrates");
const fat = document.getElementById("fat");
const fiber = document.getElementById("fiber");
const sodium = document.getElementById("sodium");
const ingredientsList = document.getElementById("ingredients-list");
const instructionsList = document.getElementById("instructions-list");
const tipsList = document.getElementById("tips_list");

let meals = [
  {
    name: "Mediterranean Quinoa Bowl",
    desc: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    difficulty: "Easy",
    region: "American",
    img: "Mediterranean Quinoa Bowl with fresh vegetables and tahini dressing",
    imgSource: "imgs/meal1.avif",
    rating: 4.5,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    totalTime: 255,
    servings: 4,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions.",
      "Prepare all vegetables while quinoa cooks.",
      "Mix tahini, lemon juice, garlic, and water.",
      "Fluff quinoa with a fork.",
      "Assemble vegetables over quinoa.",
      "Top with feta, parsley, and dressing.",
    ],
    chiefsTips: [
      "Prep ingredients first",
      "Use fresh herbs",
      "Season quinoa well",
      "Serve chilled or warm",
    ],
    nutrition: {
      calories: 320,
      protein: 34,
      carbohydrates: 18,
      fat: 12,
      fiber: 5,
      sodium: 840,
    },
  },

  {
    name: "Spicy Chicken Stir Fry",
    desc: "Tender chicken with colorful vegetables in a spicy soy sauce",
    difficulty: "Medium",
    region: "Asian",
    img: "Spicy Chicken Stir Fry with colorful vegetables",
    imgSource: "imgs/meal2.avif",
    rating: 4.8,
    reviews: 583,
    prepTime: 20,
    cookTime: 15,
    totalTime: 35,
    servings: 4,
    ingredients: [
      "Chicken breast",
      "Broccoli florets",
      "Bell peppers",
      "Carrots",
      "Soy sauce",
      "Garlic",
      "Ginger",
      "Sesame oil",
    ],
    instructions: [
      "Slice chicken into strips.",
      "Prepare vegetables.",
      "Cook chicken until golden.",
      "Stir-fry vegetables.",
      "Add sauce and toss everything together.",
      "Serve immediately with rice.",
    ],
    chiefsTips: [
      "Use high heat",
      "Don't overcook vegetables",
      "Marinate chicken for 20 minutes",
      "Serve immediately",
    ],
    nutrition: {
      calories: 410,
      protein: 38,
      carbohydrates: 22,
      fat: 18,
      fiber: 4,
      sodium: 910,
    },
  },

  {
    name: "Classic Margherita Pizza",
    desc: "Homemade pizza with fresh mozzarella, basil, and tomato sauce",
    difficulty: "Medium",
    region: "Italian",
    img: "Classic Margherita Pizza with fresh mozzarella and basil",
    imgSource: "imgs/meal3.avif",
    rating: 4.7,
    reviews: 689,
    prepTime: 30,
    cookTime: 18,
    totalTime: 48,
    servings: 6,
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Fresh mozzarella",
      "Fresh basil",
      "Olive oil",
      "Parmesan cheese",
      "Salt",
      "Black pepper",
    ],
    instructions: [
      "Preheat oven.",
      "Roll out the dough.",
      "Spread tomato sauce.",
      "Add mozzarella.",
      "Bake until golden.",
      "Top with basil before serving.",
    ],
    chiefsTips: [
      "Use fresh mozzarella",
      "Don't overload toppings",
      "Preheat the pizza stone",
      "Brush crust with olive oil",
    ],
    nutrition: {
      calories: 460,
      protein: 21,
      carbohydrates: 48,
      fat: 20,
      fiber: 3,
      sodium: 780,
    },
  },

  {
    name: "Grilled Salmon with Asparagus",
    desc: "Perfectly grilled salmon served with roasted asparagus",
    difficulty: "Easy",
    region: "European",
    img: "Grilled Salmon with roasted asparagus and lemon",
    imgSource: "imgs/meal4.avif",
    rating: 4.9,
    reviews: 731,
    prepTime: 10,
    cookTime: 20,
    totalTime: 30,
    servings: 2,
    ingredients: [
      "Salmon fillets",
      "Asparagus",
      "Olive oil",
      "Lemon",
      "Garlic",
      "Salt",
      "Black pepper",
      "Fresh dill",
    ],
    instructions: [
      "Season the salmon.",
      "Prepare asparagus.",
      "Grill salmon skin-side down.",
      "Roast asparagus.",
      "Squeeze fresh lemon.",
      "Serve with dill garnish.",
    ],
    chiefsTips: [
      "Don't overcook salmon",
      "Use fresh lemon juice",
      "Rest fish before serving",
      "Season generously",
    ],
    nutrition: {
      calories: 390,
      protein: 36,
      carbohydrates: 9,
      fat: 22,
      fiber: 4,
      sodium: 620,
    },
  },

  {
    name: "Beef Tacos",
    desc: "Crispy tacos filled with seasoned beef and fresh toppings",
    difficulty: "Easy",
    region: "Mexican",
    img: "Beef Tacos filled with seasoned beef and fresh toppings",
    imgSource: "imgs/meal5.avif",
    rating: 4.6,
    reviews: 504,
    prepTime: 15,
    cookTime: 20,
    totalTime: 35,
    servings: 4,
    ingredients: [
      "Ground beef",
      "Taco shells",
      "Lettuce",
      "Tomatoes",
      "Cheddar cheese",
      "Sour cream",
      "Taco seasoning",
      "Onion",
    ],
    instructions: [
      "Cook the beef.",
      "Add taco seasoning.",
      "Warm taco shells.",
      "Prepare toppings.",
      "Fill tacos.",
      "Serve immediately.",
    ],
    chiefsTips: [
      "Drain excess fat",
      "Warm shells before serving",
      "Use fresh vegetables",
      "Add hot sauce for spice",
    ],
    nutrition: {
      calories: 510,
      protein: 29,
      carbohydrates: 34,
      fat: 28,
      fiber: 6,
      sodium: 980,
    },
  },

  {
    name: "Chocolate Lava Cake",
    desc: "Rich chocolate cake with a warm molten center",
    difficulty: "Hard",
    region: "French",
    img: "Chocolate Lava Cake with molten chocolate center",
    imgSource: "imgs/meal6.avif",
    rating: 4.9,
    reviews: 843,
    prepTime: 20,
    cookTime: 12,
    totalTime: 32,
    servings: 4,
    ingredients: [
      "Dark chocolate",
      "Butter",
      "Eggs",
      "Sugar",
      "Flour",
      "Vanilla extract",
      "Salt",
      "Powdered sugar",
    ],
    instructions: [
      "Melt chocolate and butter.",
      "Whisk eggs and sugar.",
      "Fold in flour.",
      "Fill ramekins.",
      "Bake until edges are set.",
      "Serve warm with ice cream.",
    ],
    chiefsTips: [
      "Don't overbake",
      "Grease ramekins well",
      "Use quality chocolate",
      "Serve immediately",
    ],
    nutrition: {
      calories: 540,
      protein: 8,
      carbohydrates: 47,
      fat: 36,
      fiber: 4,
      sodium: 230,
    },
  },
];
let index;

const randomIndex = function () {
  // const randomList = meals.map(() => {
  //   const randomIndex = Math.floor(Math.random() * meals.length);
  //   console.log(randomIndex);
  //   return randomIndex;
  // });
  let randomI = Math.floor(Math.random() * meals.length);
  while (randomI == index) {
    randomI = Math.floor(Math.random() * meals.length);
  }
  index = randomI;
  return randomI;
};

const displayMeal = function () {
  const recipeIndex = randomIndex();
  const meal = meals[recipeIndex];
  recipeImg.src = meal.imgSource;
  recipeImg.alt = meal.img;
  ratingAvg.textContent = meal.rating;
  reviews.textContent = meal.reviews;
  prepTime.textContent = meal.prepTime;
  cookTime.textContent = meal.cookTime;
  servings.textContent = meal.servings;
  difficulty.textContent = meal.difficulty;
  region.textContent = meal.region;
  recipeTitle.textContent = meal.name;
  desc.textContent = meal.desc;
  calories.textContent = meal.nutrition.calories;
  protein.textContent = meal.nutrition.protein;
  carbohydrates.textContent = meal.nutrition.carbohydrates;
  fat.textContent = meal.nutrition.fat;
  fiber.textContent = meal.nutrition.fiber;
  sodium.textContent = meal.nutrition.sodium;

  renderLists(meal);
  console.log(meal);
};

const renderLists = (meal) => {
  generateIngredientsList(meal.ingredients);
  generateInstructionsList(meal.instructions);
  generateTipsList(meal.chiefsTips);
};

const toggleTimeWarning = function (totalTime) {
  const timeWarning = document.getElementById("time-warning");
  // if (totalTime > 45) timeWarning.classList.replace("d-none", "d-block");
  // else timeWarning.classList.replace("d-block", "d-none");

  timeWarning.classList.toggle("d-none", totalTime <= 45);
};

const generateIngredientsList = function (ingredients) {
  const list = [];
  ingredients.forEach((quote, i) => {
    const ingredient = ` <li class="d-flex align-items-start mb-7">
                      <div
                        class="me-7 rounded-circle flex-shrink-0 w-6 h-6 d-flex align-items-center justify-content-center text-white text-xs fw-bold mt-0.5 bg-orange"
                      >
                        ${i + 1}
                      </div>
                      <span id="ingredients-text" class="text-gray"
                        >${quote}</span
                      >
                    </li>`;
    list.push(ingredient);
  });
  ingredientsList.innerHTML = list.join("");
};

const generateInstructionsList = function (instructions) {
  const list = [];
  instructions.forEach((quote, i) => {
    const instruction = `  <div class="d-flex align-items-start mb-4">
                    <div
                      class="w-12 h-12 bg-orange rounded-4 fs-5 fw-bold text-white rounded-4 d-flex justify-content-center align-items-center flex-shrink-0 me-3"
                    >
                      ${i + 1}
                    </div>
                    <div class="flex-1 pt-2">
                      <p class="mb-0 text-gray">
                      ${quote}
                      </p>
                    </div>
                  </div>`;

    list.push(instruction);
  });
  instructionsList.innerHTML = list.join("");
};

const generateTipsList = function (tips) {
  const list = [];
  tips.forEach((quote) => {
    const tip = `   <div
                    class="d-flex align-items-start p-3 bg-yellow rounded-7 border-custom mb-3"
                  >
                    <i
                      class="text-amber text-xl me-7 mt-7 fa-solid fa-circle-check"
                    ></i>
                    <p class="text-gray mb-0">
                      ${quote}
                    </p>
                  </div>`;
    list.push(tip);
  });
  tipsList.innerHTML = list.join("");
};
displayMeal();
document.addEventListener("DOMContentLoaded", displayMeal);
btn.addEventListener("click", () => {
  displayMeal();
  document.querySelector("#ingredients-tab").click();
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
