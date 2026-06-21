import Car from "../models/Car.js";

// Get all cars with filters
const getCars = async (req, res) => {
  try {
    const {
      brand,
      fuel,
      transmission,
      minPrice,
      maxPrice,
      search,
      sort,
    } = req.query;

    let filter = {};

    // Brand Filter
    if (brand) {
      filter.brand = brand;
    }

    // Fuel Filter
    if (fuel) {
      filter.fuel = fuel;
    }

    // Transmission Filter
    if (transmission) {
      filter.transmission = transmission;
    }

    // Price Filter
    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) {
        filter.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        filter.price.$lte = Number(maxPrice);
      }
    }

    // Search by car name
    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    let query = Car.find(filter);

    // Sorting
    if (sort === "price-low") {
      query = query.sort({ price: 1 });
    }

    if (sort === "price-high") {
      query = query.sort({ price: -1 });
    }

    if (sort === "newest") {
      query = query.sort({ createdAt: -1 });
    }

    const cars = await query;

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
    const car = await Car.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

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

export {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
};