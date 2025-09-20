document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  // Example credentials
  const validEmail = "admin@farm.com";
  const validPassword = "12345";

  if (email === validEmail && password === validPassword) {
    alert("✅ Login Successful!");
    window.location.href = "dashboard.html"; // redirect to dashboard
  } else {
    alert("❌ Invalid Email or Password!");
  }
});
