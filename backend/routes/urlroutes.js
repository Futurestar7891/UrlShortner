import express from "express"
import { shorten } from "../controllers/shorten.js";
import { code } from "../controllers/code.js";
import { stats } from "../controllers/stats.js";

const router=express.Router();

router.post("/shorten",shorten);
router.get("/:code",code);
router.get("/stats/:code",stats);


export default router;