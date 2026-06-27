let url = "https://dummyjson.com/products?limit=500"
fetch(url)
     .then((res) => {
          console.log(res);
          return res.json()
     })

     .then((data) => {
          let container = document.getElementById("products");

          data.products.forEach((product) => {
               let div = document.createElement("div");

               div.innerHTML = `
               <img src="${product.thumbnail}">
               <h2>Title : ${product.title}</h2>
               <div class="priceBox">
               <h1>Price: $${product.price}</h1>
               <button class="cart-btn">Add to Cart</button>
               </div>
               <p>Category : ${product.category}</p>
               <p>Rating : ${product.rating}</p>
               <button class="details-btn">Details</button>
               `;

               container.style.display = "flex";
               container.style.flexWrap = "wrap";
               container.style.gap = "30px";
               container.style.justifyContent = "space-evenly"

               // div.style.border = "2px solid black";
               div.style.boxShadow = "0px 4px 8px grey";
               div.style.height = "500px";
               div.style.width = "350px";
               div.style.marginTop = "20px";
               div.style.padding = "10px";

               let priceBox = div.querySelector(".priceBox");
               priceBox.style.display = "flex";
               priceBox.style.justifyContent = "space-between";
               priceBox.style.alignItems = "center";

               div.addEventListener("click", () => {
                    window.location.href = `details.html?id=${product.id}`;
               });
               let detailsBtn = div.querySelector(".details-btn");

               detailsBtn.addEventListener("click", (e) => {
                    e.stopPropagation(); // parent div click ko rokega
                    window.location.href = `details.html?id=${product.id}`;
               });


               let cartBtn = div.querySelector(".cart-btn");

               cartBtn.addEventListener("click", (e) => {
                    e.stopPropagation();

                    let cart = JSON.parse(localStorage.getItem("cart")) || [];
                    cart.push(product);
                    localStorage.setItem("cart", JSON.stringify(cart));

                    alert("Product Added to Cart");
               });

               document.getElementById("cartLink").addEventListener("click", () => {
                    window.location.href = "cart.html";
               });
               div.addEventListener("click", () => {
                    window.location.href = "details.html";
               });

               container.appendChild(div);
          });
     })


     .catch((err) => {
          console.log(err);

     })

