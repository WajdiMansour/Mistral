import api from "../api";

export const registerUser = async (user) => {
  return await api("/auth/register", "POST", user);
};

export const loginUser = async (credentials) => {
  const { token } = await api("/auth/login", "POST", credentials);

  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const user = await response.json();

  return { token, user };
};

export const getUser = async () => {
  return await api("/auth/me", "GET");
};
