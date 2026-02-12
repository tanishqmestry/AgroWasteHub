document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const role = document.getElementById("role").value;

  alert(`Registration successful!\nName: ${name}\nEmail: ${email}\nRole: ${role}`);

  window.location.href = "dashboard.html";
});