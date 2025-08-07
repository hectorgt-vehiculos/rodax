document.addEventListener("DOMContentLoaded", () => {
  const token = sessionStorage.getItem("access_token");

  if (!token) {
    alert("Sesión no válida.");
    window.location.href = "index.html";
    return;
  }

  const form = document.getElementById("form-usuario");
  const mensaje = document.getElementById("mensaje");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const usuario = {
      email: document.getElementById("email").value.trim(),
      nombre: document.getElementById("nombre").value.trim(),
      role: document.getElementById("role").value,
      password: document.getElementById("password").value
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/api/usuarios/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(usuario)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(JSON.stringify(err));
      }

      mensaje.textContent = "Usuario registrado correctamente.";
      form.reset();

    } catch (error) {
      mensaje.textContent = "Error: " + error.message;
    }
  });
});
