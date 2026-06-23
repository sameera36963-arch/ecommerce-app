const express = require("express");

const Cart = require("../models/Cart");

const router = express.Router();

// Add to Cart

router.post("/", async (req, res) => {

    try {

        const cart = new Cart(req.body);

        await cart.save();

        res.status(201).json(cart);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});

// Get Cart Items

router.get("/", async (req, res) => {

    try {

        const cartItems = await Cart.find().populate("productId");

        res.json(cartItems);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});

// Remove from Cart

router.delete("/:id", async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.json({

            message: "Item Removed Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

});

module.exports = router;