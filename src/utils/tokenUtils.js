const TOKEN_KEY = "user_token";

// Get the token from localStorage (works with both JSON and plain string)
export const getToken = () => {
  const storedToken = localStorage.getItem(TOKEN_KEY);

  if (!storedToken) return null;

  try {
    // If the token was saved with JSON.stringify, this will parse it
    return JSON.parse(storedToken);
  } catch {
    // If it was saved as a plain string, return it as it is
    return storedToken;
  }
};


// Save the token after login
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(token));
};


// Remove the token on logout or when it expires
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};


// Check if the user has a token
export const hasToken = () => {
  return !!getToken();
};


// Build the auth header for API calls
export const getAuthHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};