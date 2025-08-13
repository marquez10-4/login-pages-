document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('message');

  // Dummy credentials
  const correctUsername = "admin";
  const correctPassword = "password123";

  if (username === correctUsername && password === correctPassword) {
    message.style.color = 'green';
    message.textContent = "Login successful! Redirecting...";
    // Simulate redirect
    setTimeout(() => {
      window.location.href = "dashboard.html"; // Create this page later
    }, 1500);
  } else {
    message.style.color = 'red';
    message.textContent = "Invalid username or password.";
  }
});
