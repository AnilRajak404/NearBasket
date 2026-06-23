import { Cart } from "../models/cartModel.js";
import { Product } from "../models/productModel.js";

export const getCart = async (req, res) => {
  try {
    const userId = req.userId;

    let cart = await Cart.findOne({ userId }).populate("items.productId");
    if (!cart) {
      return res.json({ success: true, cart: [] });
    }

    // Clean up items with deleted products (productId populated to null)
    const originalLength = cart.items.length;
    cart.items = cart.items.filter(item => item.productId !== null);

    if (cart.items.length !== originalLength) {
      cart.totalPrice = cart.items.reduce((acc, item) => {
        return acc + (item.productId?.productPrice || 0) * item.quantity;
      }, 0);
      await cart.save();
    }

    res.status(200).json({ success: true, cart });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const addToCart = async (req, res) => {
  try {
    const userId = req.user._id; // ✅ FIXED HERE
    const { productId } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        items: [{
          productId,
          quantity: 1,
          price: product.productPrice
        }],
        totalPrice: product.productPrice
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += 1;
      } else {
        cart.items.push({
          productId,
          quantity: 1,
          price: product.productPrice
        });
      }

      cart.totalPrice = cart.items.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
    }

    await cart.save();

    const populatedCart = await Cart.findById(cart._id)
      .populate("items.productId");

    res.status(200).json({
      success: true,
      message: "Product added Successfully",
      cart: populatedCart
    });

  } catch (error) {
    console.log("ADD TO CART ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const updateQuantity = async (req, res) => {
  try {
    // ✅ FIXED HERE
    const userId = req.userId;  
    const { productId, type } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    // Find cart (populate after finding)
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    // Populate products
    await cart.populate("items.productId");

    // Find item
    const item = cart.items.find(
      (item) =>
        item.productId &&
        item.productId._id.toString() === productId.toString()
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    // Update quantity
    if (type === "increase") {
      item.quantity += 1;
    }

    if (type === "decrease" && item.quantity > 1) {
      item.quantity -= 1;
    }

    // ✅ Safe total calculation
    cart.totalPrice = cart.items.reduce((acc, item) => {
      if (!item.productId) return acc;
      return acc + item.productId.productPrice * item.quantity;
    }, 0);

    await cart.save();

    return res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {
    console.log("Update Quantity Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const removeFromCart = async (req, res) => {
  try {
    const userId = req.userId;          // ✅ FIXED
    const { productId } = req.body;     // ✅ FIXED

    let cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    // Remove item
    cart.items = cart.items.filter(
      (item) =>
        item.productId &&
        item.productId._id.toString() !== productId.toString()
    );

    // Recalculate total price
    cart.totalPrice = cart.items.reduce((acc, item) => {
      if (!item.productId) return acc;
      return acc + item.productId.productPrice * item.quantity;
    }, 0);


    cart = await cart.populate("items.productId");

    await cart.save();

    return res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {
    console.log("Remove Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
