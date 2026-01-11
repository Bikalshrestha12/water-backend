const User = require("../models/User");

const toggleWishlist = async (req, res) => {
  const user = await User.findById(req.user.id);

  const index = user.wishlist.indexOf(req.params.productId);
  if (index > -1) {
    user.wishlist.splice(index, 1);
  } else {
    user.wishlist.push(req.params.productId);
  }

  await user.save();
  res.json(user.wishlist);
};

module.exports = {
  toggleWishlist,
};
