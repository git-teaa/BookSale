import express from "express";
import * as commentController from "../controllers/commentController.js"
import * as authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get('/', commentController.getAllComments);
router.get('/book/:id', commentController.getCommentsForBook);
router.get('/user/:id', authMiddleware.authenticateUser, commentController.getCommentsByUser);

router.post('/', authMiddleware.authenticateUser, commentController.createComment);
router.post('/:id/upvote', authMiddleware.authenticateUser, commentController.upvoteComment);
router.post('/:id/downvote', authMiddleware.authenticateUser, commentController.downvoteComment);

export default router;