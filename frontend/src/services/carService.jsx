import API from "./api";

export const getCars = (params) => {
  return API.get("/cars", { params });
};

export const getCarById = (id) => {
  return API.get(`/cars/${id}`);
};

export const createCar = (carData) => {
  return API.post("/cars", carData);
};

export const updateCar = (id, carData) => {
  return API.put(`/cars/${id}`, carData);
};

export const deleteCar = (id) => {
  return API.delete(`/cars/${id}`);
};

export default getCars;