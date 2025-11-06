import http from "./http";

export const updateUser = async (data) => {
  const response = await http.put("/users/me", data);
  return response.data;
};

export const updateFeedUser = async (type, userId) => {
  const response = await http.post(`/${type}User/${userId}`);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await http.get("/users/me");
  return response.data;
};

export const getSearchUsers = async (query) => {
  const response = await http.get(`/users/search?name=${encodeURIComponent(query)}`);
  return response?.data || [];
};

export const getCountries = async () => {
  const response = await http.get("https://countriesnow.space/api/v0.1/countries");
  return response?.data?.data;
};

export const getUsers = async (genderPreference, age, isSwiping) => {
  const response = await http.get(`/users?isSwiping=${isSwiping ? "true" : "false"}`);
  return response?.data;
};

export const getInteractionUserData = async (interactionType) => {
  const url = interactionType;
  const response = await http.get(url);
  return response?.data;
};

export default {
  updateUser,
  getCurrentUser,
  getUsers,
  getCountries,
  getSearchUsers,
  getInteractionUserData,
};
