import axios from "axios";
import { Item } from "./types";

const api = axios.create({
    baseURL: "http://localhost:8000", // FastAPI server
});

// CRUD functions
export const getItems = async () => {
    const res = await api.get<Item[]>("/items/");
    return res.data;
};

export const createItem = async (item: Omit<Item, "id">) => {
    const res = await api.post<Item>("/items/", item);
    return res.data;
};

export const updateItem = async (id: number, item: Omit<Item, "id">) => {
    const res = await api.put<Item>(`/items/${id}`, item);
    return res.data;
};

export const deleteItem = async (id: number) => {
    const res = await api.delete<Item>(`/items/${id}`);
    return res.data;
};
