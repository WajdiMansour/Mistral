import api from "../api";

export const getLists = async () => {
  return await api("/lists");
};

export const createList = async (list) => {
  return await api("/lists", "POST", list);
};

export const updateList = async (list) => {
  console.log("hello");
  return await api(`/lists/${list.id}`, "PATCH", {
    title: list.title,
    position: list.position,
  });
};

export const deleteList = async (listId) => {
  return await api(`/lists/${listId}`, "DELETE");
};
