function signupUser(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = { username, email, password };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful!");
  window.location.href = "login.html";
}

function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (storedUser && storedUser.email === email && storedUser.password === password) {
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password");
  }
}
const username = localStorage.getItem("loggedInUser") || "guest";
let allBookings = JSON.parse(localStorage.getItem("carBookings")) || {};
if (!allBookings[username]) {
  allBookings[username] = [];
}
allBookings[username].push(booking);
localStorage.setItem("carBookings", JSON.stringify(allBookings));
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const car = document.getElementById("carSelect").value;
  const duration = document.getElementById("duration").value;
  const date = document.getElementById("bookingDate").value;
  const user = JSON.parse(localStorage.getItem("currentUser")) || { username: "Guest" };

  if (!car || !duration || !date) {
    alert("Please fill out all fields.");
    return;
  }

  const booking = {
    user: user.username,
    car,
    duration,
    date,
    timestamp: new Date().toLocaleString()
  };

  let bookings = JSON.parse(localStorage.getItem("carBookings")) || [];
  bookings.push(booking);
  localStorage.setItem("carBookings", JSON.stringify(bookings));

  document.getElementById("bookingMessage").textContent =
    `✅ Your ${car} has been booked for ${duration} hour(s) on ${date}.`;

  document.getElementById("bookingForm").reset();
});

