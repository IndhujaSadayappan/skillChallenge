// src/lib/api.js

const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

export const authenticatedFetch = async (url, options = {}) => {
  const token = getAuthToken();

  if (!options.headers) {
    options.headers = {};
  }

  options.headers["Content-Type"] = "application/json";
  if (token) {
    options.headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, options);

  if (response.status === 401) {
    console.error("Unauthorized request. You may need to log in again.");
  }

  return response;
};