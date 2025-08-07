const API_URL = "http://127.0.0.1:8000/api";

// Función genérica para hacer peticiones POST con JSON
async function postData(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Error en la petición");
  }

  return response.json(); // Devuelve el JSON con los tokens
}
