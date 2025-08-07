document.addEventListener("DOMContentLoaded", () => {
  const token = sessionStorage.getItem("access_token");

  if (!token) {
    alert("Sesión no válida.");
    window.location.href = "index.html";
    return;
  }

  // Mostrar datos guardados en sesión
  document.getElementById("user-name").textContent = sessionStorage.getItem("user_name");
  document.getElementById("user-email").textContent = "Correo: " + sessionStorage.getItem("user_email");
  document.getElementById("user-role").textContent = "Rol: " + sessionStorage.getItem("user_role");

  document.getElementById("logout").addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "index.html";
  });
});
