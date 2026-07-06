// ===============================
// Load Cart from Local Storage
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===============================
// Display Products
// ===============================

function displayProducts(productArray) {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    productGrid.innerHTML = "";

    productArray.forEach(product => {

        productGrid.innerHTML += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p class="price">₹${product.price}</p>

            <button onclick="addToCart(${product.id})">

                Add to Cart

            </button>

        </div>

        `;

    });

}

// ===============================
// Add to Cart
// ===============================

function addToCart(id){

    const product = products.find(item => item.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart!");

}

// ===============================
// Search Products
// ===============================

const searchBox = document.getElementById("searchBox");

if(searchBox){

    searchBox.addEventListener("input", function(){

        const keyword = this.value.toLowerCase();

        const filtered = products.filter(product =>

            product.name.toLowerCase().includes(keyword)

        );

        displayProducts(filtered);

    });

}

// ===============================
// Filter Products
// ===============================

const categoryFilter = document.getElementById("categoryFilter");

if(categoryFilter){

    categoryFilter.addEventListener("change", function(){

        const value = this.value;

        if(value==="All"){

            displayProducts(products);

            return;

        }

        const filtered = products.filter(product=>product.category===value);

        displayProducts(filtered);

    });

}

// ===============================
// Display Cart
// ===============================

function displayCart(){

    const cartContainer=document.getElementById("cartItems");

    const total=document.getElementById("totalPrice");

    if(!cartContainer) return;

    cartContainer.innerHTML="";

    let totalAmount=0;

    cart.forEach((item,index)=>{

        totalAmount += item.price;

        cartContainer.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

            </div>

            <button onclick="removeItem(${index})">

                Remove

            </button>

        </div>

        `;

    });

    total.textContent="₹"+totalAmount;

}

// ===============================
// Remove Item
// ===============================

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

// ===============================
// Load Data
// ===============================

window.onload=function(){

    displayProducts(products);

    displayCart();

}