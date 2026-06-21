import mongoose from "mongoose";
import dotenv from "dotenv";
import Car from "./models/Car.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Car.insertMany([
  {
    name: "BMW M4 Competition",
    brand: "BMW",
    price: 78500,
    year: 2024,
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e",
    description: "Luxury sports car",
  },
  {
    name: "Mercedes AMG GT",
    brand: "Mercedes",
    price: 92000,
    year: 2024,
    fuel: "Petrol",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    description: "High performance coupe",
  },
  {
      id: 3,
      name: "Audi RS7",
      brand: "Audi",
      price: 87000,
      year: 2023,
      fuel: "Petrol",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
    },
    {
      id: 4,
      name: "Toyota Corolla",
      brand: "Toyota",
      price: 25000,
      year: 2024,
      fuel: "Hybrid",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
    },
    {
      id: 4,
      name: "Toyota Corolla",
      price: 25000,
      image:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
    },
]);

console.log("Database seeded");
process.exit();