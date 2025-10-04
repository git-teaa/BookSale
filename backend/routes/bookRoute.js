import express from "express";
import * as bookController from "../controllers/bookController.js";
import * as authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", bookController.getAllBooks);
router.get('/uploader', authMiddleware.authenticateUser, bookController.getBooksByUploader);
router.get("/:id", bookController.getABook);

router.post("/", authMiddleware.authenticateUser, bookController.createBook);

router.put("/:id", authMiddleware.authenticateUser, bookController.updateABook);

router.delete("/:id",authMiddleware.authenticateUser, bookController.deleteABook);


export default router;