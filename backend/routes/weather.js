import express from "express";
import {getWeather, getHistory} from "../controllers/weatherController.js";

const router = express.Router();

router.get("/:city", getWeather);

router.get("/", getHistory);

export default router;