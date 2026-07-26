let allProducts = [];

fetch("data/products.json")
    .then(response => response.json())
    .then(products => {

        allProducts = products;

        displayProducts(products);

        document
            .getElementById("searchInput")
            .addEventListener("input", searchProducts);

    });

function displayProducts(products){

    const productGrid = document.getElementById("productGrid");

    productGrid.innerHTML = "";

    products.forEach(product => {

        productGrid.innerHTML += `

        <div class="product-card">

            <span class="badge">${product.badge}</span>

            <button class="wishlist-btn">
                <i class="fa-regular fa-heart"></i>
            </button>

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <div class="rating">
                ${"⭐".repeat(product.rating)}
            </div>

            <div class="price">

                <span class="new-price">₹${product.price.toLocaleString()}</span>

                <span class="old-price">₹${product.oldPrice.toLocaleString()}</span>

            </div>

            <button class="cart-btn">

                <i class="fa-solid fa-cart-shopping"></i>

                Add to Cart

            </button>

        </div>

        `;

    });

}

function searchProducts(){

    const keyword = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered = allProducts.filter(product =>

        product.name.toLowerCase().includes(keyword) ||

        product.brand.toLowerCase().includes(keyword) ||

        product.category.toLowerCase().includes(keyword)

    );

    displayProducts(filtered);

}

document.addEventListener("change", function(e){

    if(e.target.classList.contains("category-filter")){

        const selected = [...document.querySelectorAll(".category-filter:checked")]

            .map(item => item.value);

        if(selected.length===0){

            displayProducts(allProducts);

            return;

        }

        const filtered = allProducts.filter(product =>

            selected.includes(product.category)

        );

        displayProducts(filtered);

    }

});