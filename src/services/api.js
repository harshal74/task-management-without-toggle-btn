import axios from "axios";

// Base URL for the fake API used to fetch users
const BASE_URL = "https://jsonplaceholder.typicode.com";

// Fetch the list of users from the API
export const fetchUsers = async () => {
  const response = await axios.get(`${BASE_URL}/users`);
  return response.data;
};
