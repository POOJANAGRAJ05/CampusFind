import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const getItems = () => API.get("/items");

export const createItem = (item) => API.post("/items", item);

export const updateItem = (id, data) =>
    API.patch(`/items/${id}`, data);

export const deleteItem = (id) =>
    API.delete(`/items/${id}`);

export default API;