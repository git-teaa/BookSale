import express from "express";
import * as ratingController from '../controllers/ratingController.js';
import * as authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware.authenticateUser, ratingController.createARate);
router.get('/book/:id', ratingController.getRatingsForBook);

export default router;