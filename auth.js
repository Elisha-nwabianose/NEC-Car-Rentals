// SIGNUP FUNCTION
function signupUser(event) {
  event.preventDefault();
  const name = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  if (!name || !email || !password) return;
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find(u => u.email === email)) return alert("Email already exists.");
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  const modal = new bootstrap.Modal(document.getElementById("successModal"));
  modal.show();
  setTimeout(() => {
    modal.hide();
    window.location.href = "login.html";
  }, 3000);
}

// LOGIN FUNCTION
function loginUser(event) {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return alert("Invalid email or password.");
  localStorage.setItem("loggedInUser", JSON.stringify(user));
  alert("Login successful!");
  window.location.href = "index.html";

});
localStorage.setItem("bookings", JSON.stringify(bookings));

}

// LOGOUT FUNCTION
function logoutUser() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

// DISPLAY USER
function displayUserOnHome() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const userNav = document.getElementById("userNav");
  const defaultNav = document.getElementById("defaultNav");

  if (user && user.name) {
    if (defaultNav) defaultNav.style.display = "none";
    if (userNav) {
      document.getElementById("welcomeUser").textContent = `Welcome, ${user.name}`;
      userNav.style.display = "flex";
    }
  }
}
