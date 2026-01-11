const Review = require("../models/Review");

const getReviewsByProduct = async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId });
  res.json(reviews);
};

const createReview = async (req, res) => {
  const review = await Review.create({
    product: req.params.productId,
    author: req.body.author,
    rating: req.body.rating,
    comment: req.body.comment,
  });
  res.status(201).json(review);
};

module.exports = {
  getReviewsByProduct,
  createReview,
};
