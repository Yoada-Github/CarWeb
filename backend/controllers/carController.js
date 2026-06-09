import Car from "../models/Car.js";

export const getCars = async (req, res) => {
  const cars = await Car.find();
  res.json(cars);
};

export const createCar = async (req, res) => {
  const car = await Car.create(req.body);
  res.json(car);
};

export const getCarById = async (req, res) => {
  const car = await Car.findById(req.params.id);
  res.json(car);
};

export const deleteCar = async (req, res) => {
  await Car.findByIdAndDelete(req.params.id);
  res.json({ message: "Car deleted" });
};