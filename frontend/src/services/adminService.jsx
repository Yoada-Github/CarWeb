import API from "./api";


// Get all cars
export const getAdminCars = async () => {
    const response = await API.get("/cars");
    return response.data;
};


// Update car
export const updateCar = async (id, carData) => {
    const response = await API.put(`/cars/${id}`, carData);
    return response.data;
};


// Delete car
export const deleteCar = async (id) => {
    const response = await API.delete(`/cars/${id}`);
    return response.data;
};


// Add new car
export const createCar = async (carData) => {
    const response = await API.post("/cars", carData);
    return response.data;
};