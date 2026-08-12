const apiUrl = "https://fakestoreapi.com/products";

const productsContainer = document.getElementById("products");

fetch(apiUrl)
    .then(response => response.json())
    .then(products => {

        products.forEach(product => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">

                <h2>${product.title}</h2>

                <p class="price">
                    $${product.price}
                </p>

                <p class="category">
                    <strong>Category:</strong>
                    ${product.category}
                </p>

                <p class="rating">
                ${product.rating.rate} / 5
                </p>
            `;

            productsContainer.appendChild(card);
        });
    })

    .catch(error => {
        console.log("Error:", error);
        productsContainer.innerHTML =
            "<h2>Failed to load products</h2>";
    });