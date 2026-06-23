
const API_URL = "http://localhost:5000/api/cart";

const cartList = document.getElementById("cartList");

async function loadCart() {

    const response = await fetch(API_URL);

    const cartItems = await response.json();

    cartList.innerHTML = "";

    cartItems.forEach(item => {

    if (!item.productId) {
        return;
    }

        cartList.innerHTML += `

            <div class="card">

                <h2>${item.productId.name}</h2>

                <p>${item.productId.description}</p>

                <p><strong>Price:</strong> ₹${item.productId.price}</p>

                <p><strong>Quantity:</strong> ${item.quantity}</p>

            </div>

        `;

    });

}

loadCart();
document.getElementById("orderBtn").addEventListener("click", async () => {

    const cartResponse = await fetch("http://localhost:5000/api/cart");
    const cartItems = await cartResponse.json();

    if (cartItems.length === 0) {
        alert("Cart is Empty!");
        return;
    }

    const item = cartItems[0];

    const order = {
        productId: item.productId._id,
        quantity: item.quantity,
        totalPrice: item.productId.price * item.quantity
    };

    const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(order)
    });

    const data = await response.json();

    alert("Order Placed Successfully!");
    console.log(data);

});

