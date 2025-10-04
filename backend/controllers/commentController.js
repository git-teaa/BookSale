import Comment from "../models/Comment.js";

export const getAllComments = async (req, res) => {
  try {
    const comments = await Comment.find().populate('postedBy', ['username', 'email']);
    return res.status(200).json({
      message: "The comments have listed successfully",
      comments: comments,
    });
  } catch (error) {
    console.error("Error getting comments:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
};

export const createComment = async (req, res) => {
  try {
    const { bookId, content, userId } = req.body;

    const newComment = await Comment.create({
      content: content,
      book: bookId,
      postedBy: userId
    });

    return res.status(201).json({
      message: "The comment was created successfully",
      comment: newComment
    });
  } catch (error) {
    return res.status(400).json({
      message: "Bir hata meydana geldi",
      error
    });
  }
}

export const getCommentsForBook = async (req, res) => {
  try {
    const bookId = req.params.id;

    const comments = await Comment.find({
      book: bookId
    }).populate('postedBy', 'username email');

    return res.status(200).json({
      message: "Kitap için gelen yorumlar başarılı bir şekilde alındı.",
      comments
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export const getCommentsByUser = async (req, res) => {
  try {
    const id = req.params.id;

    const comments = await Comment.find({
      postedBy: id
    }).populate('book');

    return res.status(200).json({
      message: 'Comments for book fetched',
      comments
    });
  } catch (error) {
    console.log('Error at get comments by user', error);
    return res.status(500).json({
      error: 'Internal Server Error'
    });
  }
}

export const upvoteComment = async (req, res) => {
  try {
    const commentId = req.params.id;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);

    comment.upvotes.push(userId);

    await comment.save();

    return res.status(200).json({
      message: 'Upvoted successfully',
      comment
    });
  } catch (error) {
    console.log('Error at upvote comment by user', error);
    return res.status(500).json({
      error: 'Internal Server Error'
    });
  }
}

export const downvoteComment = async (req, res) => {
  try {
    const commentId = req.params.id;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);

    comment.upvotes = comment.upvotes.filter(upvote => upvote.toString() !== userId.toString());

    await comment.save();

    return res.status(200).json({
      message: 'Downvoted successfully',
      comment
    });
  } catch (error) {
    console.log('Error at downvote comment by user', error);
    return res.status(500).json({
      error: 'Internal Server Error'
    });
  }
}