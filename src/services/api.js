import axios from "axios";

const API = axios.create({
  baseURL: "https://fakestoreapi.com",
});

const toProduct = (product) => ({
  ...product,
  images: [product.image, product.image, product.image],
});

export const getProducts = async () => {
  const response = await API.get("/products");
  return response.data.map(toProduct);
};

export const getProductById = async (id) => {
  const response = await API.get(`/products/${id}`);
  return toProduct(response.data);
};

export const getCategories = async () => {
  const response = await API.get("/products/categories");
  return response.data;
};
