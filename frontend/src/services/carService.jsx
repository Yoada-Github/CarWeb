
import API from "./api";

// Get all cars
export const getCars = (params = {}) => {
  return API.get("/cars", { params });
};

// Get one car by ID
export const getCarById = (id) => {
  if (!id || id === "undefined" || id === "null") {
    console.error("❌ getCarById called without a valid ID:", id);
    return Promise.reject(new Error("Car ID is required"));
  }

  return API.get(`/cars/${id}`);
};

// Create car
export const createCar = (carData) => {
  return API.post("/cars", carData);
};

// Update car
export const updateCar = (id, carData) => {
  if (!id || id === "undefined" || id === "null") {
    console.error("❌ updateCar called without a valid ID:", id);
    return Promise.reject(new Error("Car ID is required"));
  }

  return API.put(`/cars/${id}`, carData);
};

// Delete car
export const deleteCar = (id) => {
  if (!id || id === "undefined" || id === "null") {
    console.error("❌ deleteCar called without a valid ID:", id);
    return Promise.reject(new Error("Car ID is required"));
  }

  return API.delete(`/cars/${id}`);
};

export default getCars;
