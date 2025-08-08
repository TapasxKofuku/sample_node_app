import { Router } from "express";
import { getContries } from "../controllers/random.controller.js";
const router = Router();

router.get('/countries',async (req, res) => {
  try {
    const countries = await getContries(req, res);
    res.status(200).json(countries);
  } catch (error:any) {
    res.status(500).json({ message: error.message });
  }
});