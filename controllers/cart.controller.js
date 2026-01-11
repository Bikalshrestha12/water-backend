// const Cart = require("../models/Cart");

// /**
//  * GET USER CART
//  */
// const getCart = async (req, res) => {
//   try {
//     const cart = await Cart.findOne({ user: req.user.id }).populate(
//       "items.product"
//     );
//     res.status(200).json(cart || { items: [] });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * ADD TO CART (NO DUPLICATES)
//  */
// const addToCart = async (req, res) => {
//   const { product, variant, quantity = 1 } = req.body;

//   try {
//     let cart = await Cart.findOne({ user: req.user.id });

//     if (!cart) {
//       cart = new Cart({ user: req.user.id, items: [] });
//     }

//     // Check if product + variant already exists
//     const itemIndex = cart.items.findIndex(
//       (item) =>
//         item.product.toString() === product &&
//         JSON.stringify(item.variant) === JSON.stringify(variant)
//     );

//     if (itemIndex > -1) {
//       // Increase quantity
//       cart.items[itemIndex].quantity += quantity;
//     } else {
//       cart.items.push({ product, variant, quantity });
//     }

//     await cart.save();
//     res.status(200).json(cart);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * UPDATE ITEM QUANTITY
//  */
// const updateQuantity = async (req, res) => {
//   const { itemId, quantity } = req.body;

//   try {
//     const cart = await Cart.findOne({ user: req.user.id });
//     if (!cart) return res.status(404).json({ message: "Cart not found" });

//     const item = cart.items.id(itemId);
//     if (!item) return res.status(404).json({ message: "Item not found" });

//     item.quantity = quantity;
//     await cart.save();

//     res.status(200).json(cart);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * REMOVE ITEM FROM CART
//  */
// const removeFromCart = async (req, res) => {
//   const { itemId } = req.params;

//   try {
//     const cart = await Cart.findOne({ user: req.user.id });
//     if (!cart) return res.status(404).json({ message: "Cart not found" });

//     cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
//     await cart.save();

//     res.status(200).json(cart);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * CLEAR CART
//  */
// const clearCart = async (req, res) => {
//   try {
//     await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] });

//     res.status(200).json({ message: "Cart cleared" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   getCart,
//   addToCart,
//   updateQuantity,
//   removeFromCart,
//   clearCart,
// };

const Cart = require("../models/Cart");

/**
 * GET USER CART
 */
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product"
    );
    res.status(200).json(cart || { items: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ADD TO CART OR UPDATE QUANTITY IF SAME PRODUCT
 */
const addToCart = async (req, res) => {
  const { product, variant, quantity = 1 } = req.body;

  try {
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    // Check if product + variant already exists
    const itemIndex = cart.items.findIndex(
      (item) =>
        item.product.toString() === product &&
        JSON.stringify(item.variant) === JSON.stringify(variant)
    );

    if (itemIndex > -1) {
      // Update quantity of existing item
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Add new product to cart
      cart.items.push({ product, variant, quantity });
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * UPDATE ITEM QUANTITY
 */
const updateQuantity = async (req, res) => {
  const { itemId, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.id(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.quantity = quantity;
    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * REMOVE ITEM FROM CART (REMOVE WHOLE PRODUCT)
 */
const removeFromCart = async (req, res) => {
  const { itemId } = req.params;

  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // Remove the product entirely
    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    await cart.save();

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * CLEAR CART (REMOVE ALL ITEMS)
 */
const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] });
    res.status(200).json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
};
