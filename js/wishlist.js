var btnRemovel = document.querySelector(".removel")
var btnRemoves = document.querySelector(".removes")
var userName   = document.querySelector(".user-name")
var display    = document.querySelector(".display-none")
var logOut     = document.querySelector("#logout")


var validateser = localStorage.getItem("loggedUserName")

if(!validateser){
    btnRemovel.style.display = "block";
    btnRemoves.style.display = "block";
    display.style.display = "none";
}

if(validateser){
    btnRemovel.remove()
    btnRemoves.remove()
    display.style.display = "flex";
    userName.innerHTML = validateser
}

logOut.addEventListener("click" , function(e){
    e.preventDefault()
    localStorage.removeItem("loggedUserName");
    location.href = "../login.html";
})
// ====================================================

let cart = JSON.parse(localStorage.getItem("productsInCart")) || [];


let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);



function displayCart(){
    let container = document.querySelector("#selected .content");
    container.innerHTML = ""; 

    cart.forEach(item => {
        container.innerHTML += `
            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    <div class="col-md-4">
                        <img src="${item.imgUrl || "imgs/2.jpg"}" class="img-fluid rounded-start" alt="${item.tittle}">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h5 class="card-title">${item.tittle}</h5>
                            <p class="card-text">price: $${item.price}</p>

                            <span class="amount" onclick="updateQuantity(${item.id}, 'dec')">-</span>
                            <span id="qty-${item.id}">${item.quantity}</span>
                            <span class="amount" onclick="updateQuantity(${item.id}, 'inc')">+</span>

                            <button class="btn btn-danger mt-3" onclick="removeFromCart(${item.id})">Remove From Cart</button>
                        </div>
                    </div>
                </div>
            </div>`;
    });

    
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.querySelector("#selected .total h4").innerText = "total : " + total +"$";
}


function updateQuantity(id, action){
    cart = cart.map(item => {
        if(item.id === id){
            if(action === "inc"){
                item.quantity++;
            } else if(action === "dec" && item.quantity > 1){
                item.quantity--;
            }
        }
        return item;
    });

    
    localStorage.setItem("productsInCart", JSON.stringify(cart));

    
    displayCart();
}


function removeFromCart(id){
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("productsInCart", JSON.stringify(cart));
    displayCart();
}


displayCart();
// ////////////////////////////////
let cartFav = JSON.parse(localStorage.getItem("prouctInFavorite")) || [];

function displayCartFav(){
    let container = document.querySelector("#favorite .content");
    container.innerHTML = ""; 

    
    let cartFav = JSON.parse(localStorage.getItem("prouctInFavorite")) || [];

    cartFav.forEach(item => {
        container.innerHTML += `
            <div class="card" style="width: 18rem;">
                <img src="${item.imgUrl}" class="card-img-top" alt="watch">
                <div class="card-body">
                    <h5 class="card-title">${item.tittle}</h5>
                    <p class="card-text">price: ${item.price}</p>
                    <div class="add">
                        <i class="fas fa-heart" style="color:red; cursor:pointer" data-id="${item.id}"></i>
                    </div>
                </div>
            </div>`;
    });

    
    let hearts = container.querySelectorAll(".fa-heart");
    hearts.forEach(heart => {
        heart.addEventListener("click", function(){
            let id = this.getAttribute("data-id");
            let cartFav = JSON.parse(localStorage.getItem("prouctInFavorite")) || [];
            cartFav = cartFav.filter(p => p.id != id); 
            localStorage.setItem("prouctInFavorite", JSON.stringify(cartFav));
            displayCartFav(); 
        });
    });
}

displayCartFav();


