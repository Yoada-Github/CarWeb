import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Car from "./models/Car.js";
import cars from "./data/Car.js";

dotenv.config();

const importData = async () => {
  try {

    await connectDB();

    console.log("Number of cars in seed file:", cars.length);

    await Car.deleteMany();

    const insertedCars = await Car.insertMany(cars);

    console.log(`${insertedCars.length} Cars imported successfully!`);

    process.exit();

  } catch (error) {

    console.log(error);

    process.exit(1);

  }
};

importData();