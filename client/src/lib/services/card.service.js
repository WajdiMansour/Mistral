import api from "../api";

export const getCards = async (listId) => {
  return await api(`/cards?list_id=${listId}`);
};

export const createCard = async (card) => {
  return await api("/cards", "POST", card);
};

export const updateCard = async (card) => {
  return await api(`/cards/${card.id}`, "PATCH", card);
};

export const deleteCard = async (cardId) => {
  return await api(`/cards/${cardId}`, "DELETE");
};
