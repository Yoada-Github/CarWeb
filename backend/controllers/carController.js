import Car from "../models/Car.js";

// Get all cars with filters
const getCars = async (req, res) => {
  try {
    const { brand, fuel, color, mileage, engine, transmission, maxPrice } =
      req.query;

    let filter = {};

    if (brand) {
      filter.brand = brand;
    }
    if (color) {
      filter.color = color;
    }
    if (mileage) {
      filter.mileage = mileage;
    }
    if (engine) {
      filter.engine = engine;
    }

    if (fuel) {
      filter.fuel = fuel;
    }

    if (transmission) {
      filter.transmission = transmission;
    }

    if (maxPrice) {
      filter.price = {
        $lte: Number(maxPrice),
      };
    }

    const cars = await Car.find(filter);

    res.status(200).json(cars);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Car
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Create Car
const createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);

    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Car
const updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Car
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Car deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export { getCars, getCarById, createCar, updateCar, deleteCar };
