const cars = [
  { id: 1, name: "Tesla Model S", price: "$75,000", image: "assets/tesla.jpg", type: "buy" },
  { id: 2, name: "Toyota Corolla", price: "$150/day", image: "assets/corolla.jpg", type: "rent" },
  { id: 3, name: "BMW X5", price: "$90,000", image: "assets/bmw.jpg", type: "buy" },
  { id: 4, name: "Hyundai Elantra", price: "$100/day", image: "assets/elantra.jpg", type: "rent" }
];

function displayCars(filteredCars) {
  const container = document.getElementById("carGrid");
  container.innerHTML = "";

  filteredCars.forEach(car => {
    container.innerHTML += `
      <div class="car-card">
        <img src="${car.image}" alt="${car.name}" />
        <h3>${car.name}</h3>
        <p>${car.price}</p>
        <a href="car-details.html?id=${car.id}">View Details</a>
      </div>
    `;
  });
  
}
document.getElementById("searchInput").addEventListener("input", () => {
  const term = document.getElementById("searchInput").value.toLowerCase();
  const filtered = cars.filter(car =>
    car.name.toLowerCase().includes(term) || car.price.toLowerCase().includes(term)
  );
  displayCars(filtered);
});


function filterCars() {
  const filter = document.getElementById("filterType").value;
  const filtered = filter === "all" ? cars : cars.filter(car => car.type === filter);
  displayCars(filtered);
}

window.onload = () => {
  const hash = window.location.hash.replace("#", "");
  const dropdown = document.getElementById("filterType");

  if (hash === "rent" || hash === "buy") {
    dropdown.value = hash;
  }

  filterCars();

  // Optional: smooth scroll to car grid if filtered by hash
  if (hash === "rent" || hash === "buy") {
    document.getElementById("carGrid").scrollIntoView({ behavior: "smooth" });
  }
};
// listings.js
const cars = [
  {
    id: 1,
    name: "Toyota Corolla",
    image: "https://uploads.onecompiler.io/...jpg",
    price: "$50 /Per 2hrs",
    type: "Sedan",
    kilometers: "450 km",
    durability: "High",
    roadTypes: "Urban, Highway"
  },
  {
    id: 2,
    name: "Rolls Royce",
    image: "https://uploads.onecompiler.io/...jpg",
    price: "$250 /Per 2hrs",
    type: "Luxury",
    kilometers: "300 km",
    durability: "Very High",
    roadTypes: "Urban Only"
  },
  // Add more cars
];

// Search functionality
document.getElementById("searchInput").addEventListener("input", function () {
  const searchValue = this.value.toLowerCase();
  const carGrid = document.getElementById("carGrid");
  carGrid.innerHTML = "";

  const filteredCars = cars.filter(car => 
    car.name.toLowerCase().includes(searchValue) ||
    car.price.toLowerCase().includes(searchValue)
  );

  if (filteredCars.length === 0) {
    carGrid.innerHTML = `<p style="text-align:center;">No car found with that name or price.</p>`;
    return;
  }

  filteredCars.forEach(car => {
    carGrid.innerHTML += `
      <div class="car-card">
        <img src="${car.image}" alt="${car.name}" />
        <div class="car-info">
          <h3>${car.name}</h3>
          <p class="price">${car.price}</p>
          <a href="car-details.html?id=${car.id}" class="btn">Rent Now</a>
        </div>
      </div>
    `;
  });
});

// Initial render
window.addEventListener("DOMContentLoaded", () => {
  const carGrid = document.getElementById("carGrid");
  cars.forEach(car => {
    carGrid.innerHTML += `
      <div class="car-card">
        <img src="${car.image}" alt="${car.name}" />
        <div class="car-info">
          <h3>${car.name}</h3>
          <p class="price">${car.price}</p>
          <a href="car-details.html?id=${car.id}" class="btn">Rent Now</a>
        </div>
      </div>
    `;
  });
});

