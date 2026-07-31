import express from "express";

import {getCars, getCarById,createCar, updateCar,deleteCar, getAdminCars,} from "../controllers/carController.js";

const router = express.Router();

router.get("/", getCars);

router.get("/:id", getCarById);
router.get("/admin/all", getAdminCars);

router.post("/admin/create", createCar);

router.put("/admin/update/:id", updateCar);

router.delete("/admin/delete/:id", deleteCar);

export default router;