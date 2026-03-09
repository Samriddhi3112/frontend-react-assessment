import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com"
});

export const getProducts = (limit, skip) =>
  API.get(`/products?limit=${limit}&skip=${skip}`);

export const getCategories = () =>
  API.get("/products/categories");

export const getProductsByCategory = (category) =>
  API.get(`/products/category/${category}`);

export const getProductById = (id) =>
  API.get(`/products/${id}`);