let gallary = document.querySelector(".gallary");

fetch("https://fakestoreapi.com/products")

.then(response => response.json())

.then(products =>  {

    products.forEach(product =>  {


        let image = document.createElement("img")


        image.src = product.image;


        gallary.appendChild(image)
    });

});