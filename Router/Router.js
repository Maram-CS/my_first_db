import {Router} from "express";
import {deletJuice,UpdateJuice,getOne,Addjuice,getALL} from "..//ControllerJuice/controller.js";

const router = Router();

router.get("/",getALL);
router.get("/:id",getOne);
router.post("/add",Addjuice);
router.put("/:id",UpdateJuice);
router.delete("/:id",deletJuice);

export default router;