export default async function api(endpoint, method = "GET", body) {
  const response = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}: ${response.statusText}`);
  }

  // Si le status de la réponse est 204 No Content
  // Alors on renvois true car il n'y a pas json à récupérer
  // Cela évite une erreur dans la console
  if (response.status === 204) {
    return true;
  }

  const data = await response.json();
  return data;
}
