import api from "../api";

export const getTags = async () => {
  return await api("/tags");
};

export const createTag = async (tag) => {
  return await api("/tags", "POST", tag);
};

export const updateTag = async (tag) => {
  return await api(`/tags/${tag.id}`, "PATCH", tag);
};

export const deleteTag = async (tagId) => {
  return await api(`/tags/${tagId}`, "DELETE");
};
