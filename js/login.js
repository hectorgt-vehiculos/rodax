document.getElementById("login-form").addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const data = await postData(`${API_URL}/token/`, { email, password });

    // Guardamos token y datos del usuario
    sessionStorage.setItem("access_token", data.access);
    sessionStorage.setItem("user_id", data.id);
    sessionStorage.setItem("user_email", data.email);
    sessionStorage.setItem("user_name", data.nombre);
    sessionStorage.setItem("user_role", data.role);

    window.location.href = "presentacion.html";

  } catch (err) {
    alert("Login fallido: " + err.message);
  }
});
