import Rating from '../models/Rating.js';

export const createARate = async (req, res) => {
  try {
    const { bookId, rate, userId } = req.body;

    const newRate = await Rating.create({
      rate: rate,
      book: bookId,
      ratedBy: userId
    });

    return res.status(201).json({
      message: "The rating was created successfully",
      rating: newRate
    });
  } catch (error) {
    return res.status(400).json({
      message: "An error occurred while creating the rating",
      error: error.message
    });
  }
};

export const getRatingsForBook = async (req, res) => {
  try {
    const bookId = req.params.id;

    const ratings = await Rating.find({
      book: bookId
    }).populate('ratedBy', 'username');

    return res.status(200).json({
      message: "Ratings for the book fetched successfully",
      ratings
    });
  } catch (error) {
    console.error('Error at getRatingsForBook', error);
    return res.status(500).json({
      error: 'Internal Server Error'
    });
  }
};