console.log("Script Loaded");
const API_URL = "http://localhost:5000/api/products";

const productList = document.getElementById("productList");

async function loadProducts() {

    const response = await fetch(API_URL);

    const products = await response.json();

    productList.innerHTML = "";

    products.forEach(product => {

        productList.innerHTML += `

            <div class="card">

                <h3>${product.name}</h3>

              <p>${product.description}</p>

                <p><strong>Category:</strong> ${product.category}</p>

                <p><strong>Price:</strong> ₹${product.price}</p>

                <button onclick="addToCart('${product._id}')">Add to Cart</button>

            </div>

        `;

    });

}

loadProducts();
async function addToCart(productId) {

    const cartItem = {
        productId: productId,
        quantity: 1
    };

    const response = await fetch("http://localhost:5000/api/cart", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(cartItem)

    });

    const data = await response.json();

    alert("Product Added to Cart!");

    console.log(data);
}
