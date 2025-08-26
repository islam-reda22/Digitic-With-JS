// =============== Navbar & Login Check ===============
var btnRemovel = document.querySelector(".removel")
var btnRemoves = document.querySelector(".removes")
var userName   = document.querySelector(".user-name")
var display    = document.querySelector(".display-none")
var logOut     = document.querySelector("#logout")


var validateser = localStorage.getItem("loggedUserName")

btnRemovel.addEventListener("click" , function(e){
    e.preventDefault();
    window.location.href = "../login.html"
})
btnRemoves.addEventListener("click" , function(e){
    e.preventDefault();
    window.location.href = "../register.html"
})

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

// =============== Products Data ===============
var ProductContainer = document.querySelector("#ProductContainer")

var products = [
    {
        id : 1,
        imgUrl : "imgs/1.jpg",
        tittle : "Golden Watch",
        category: "watch",
        price : 400
    },
    {
        id : 2,
        imgUrl : "imgs/2.jpg",
        tittle : "air pods",
        category: "accessories",
        price : 250
    },
    {
        id : 3,
        imgUrl : "imgs/3.jpg",
        tittle : "Golden Watch",
        category: "watch",
        price : 800
    },
    {
        id : 4,
        imgUrl : "imgs/4.jpg",
        tittle : "Vibe",
        category: "accessories",
        price : 500
    },
    {
        id : 5,
        imgUrl : "imgs/5.jpg",
        tittle : "hands",
        category: "accessories",
        price : 300
    },
    {
        id : 6,
        imgUrl : "imgs/1.jpg",
        tittle : "Golden Watch",
        category: "watch",
        price : 120
    }
]

// =============== Draw Products ===============
function drowProduct(arr = products){
    let y = arr.map((item) => {
        return `
        <div class="card" style="width: 18rem;">
            <img src="${item.imgUrl}" class="card-img-top" alt="">
            <div class="card-body">
                <h5 class="card-title">${item.tittle}</h5>
                <p class="card-text">price : $${item.price}</p>
                <div class="add">
                    <i class="fas fa-heart favorite"  onclick="check()" data-id="${item.id}" ></i>
                    <a href="#" class="btn btn-primary"  onclick="add_cart(${item.id} , this)" >Add to cart</a>
                </div>
            </div>
        </div>`
    }).join("");
    ProductContainer.innerHTML = y;
}
drowProduct();

// =============== Check Login when click "Add to cart" ===============
function check(){
    let logged = localStorage.getItem("loggedUserName");
    if(logged){
        let favoriteIcons = document.querySelectorAll(".favorite");
        let favoriteList = JSON.parse(localStorage.getItem("prouctInFavorite")) || [];

        // أول ما تفتح الصفحة، لو المنتج موجود في الفيفوريت خلّي الأيقونة حمرا
        favoriteIcons.forEach(icon => {
            let id = icon.getAttribute("data-id");
            let existing = favoriteList.find(p => p.id == id);
            if(existing){
                icon.style.color = "red";
            }else{
                icon.style.color = "black";
            }
        });

        favoriteIcons.forEach(icon => {
            icon.addEventListener("click", function (){
                let id = this.getAttribute("data-id");
                let favoriteList = JSON.parse(localStorage.getItem("prouctInFavorite")) || [];

                let existing = favoriteList.find(p => p.id == id);
                if(existing){
                    this.style.color = "black";
                    favoriteList = favoriteList.filter(p => p.id != id);
                }else{
                    this.style.color = "red";
                    let chossenItemFav = products.find(item => item.id == id);
                    if(chossenItemFav){
                        let productObjFav = {
                            id: chossenItemFav.id,
                            imgUrl: chossenItemFav.imgUrl,
                            tittle: chossenItemFav.tittle,
                            price: chossenItemFav.price
                        };
                        favoriteList.push(productObjFav);
                    }
                }

                localStorage.setItem("prouctInFavorite", JSON.stringify(favoriteList));
            });
        });
    }else{
        window.location.href = "../login.html";
    }
}




// =============== Search ===============
document.querySelector("#search").addEventListener("keyup", function(){
    let type   = document.querySelector("#type").value;   // tittle   || category
    let value  = this.value.toLowerCase();

    let result = products.filter(item => 
        item[type].toLowerCase().includes(value)
    );

    drowProduct(result);
});



//  ============ wishlist ================

function displayCart(){
    if(wishlistProduct.style.display === "block"){
        wishlistProduct.style.display = "none";
    } else {
        wishlistProduct.style.display = "block";
    }
}

var productsInCart = JSON.parse(localStorage.getItem("productsInCart")) || []

var wishlistProduct =document.querySelector(".wishlistProduct")

function save_products(){
    localStorage.setItem("productsInCart" , JSON.stringify(productsInCart))
}


function load_products(){
    if(!currentUser) return; 
    let saved = localStorage.getItem("productsInCart_" + currentUser);
    if(saved){
        productsInCart = JSON.parse(saved);
    }else{
        productsInCart = [];
    }
}

function save_products(){
    if(!currentUser) return;
    localStorage.setItem("productsInCart_" + currentUser, JSON.stringify(productsInCart));
}


function load_products(){
    if(!currentUser) return;
    let saved = localStorage.getItem("productsInCart_" + currentUser);
    if(saved){
        productsInCart = JSON.parse(saved);
    } else {
        productsInCart = [];
    }
}



function login(username){
    localStorage.setItem("currentUser", username);
    currentUser = username;
    load_products();
    render_product(); 
    updateCount();   
}

function add_cart(id, el) {
    let chossenItem = products.find(item => item.id == id);
    let existingIndex = productsInCart.findIndex(p => p.id == id);

    if (existingIndex !== -1) {
        
        productsInCart.splice(existingIndex, 1);
        el.innerHTML = "Add to Cart";
        el.style.backgroundColor = "blue";

        
        let productDiv = document.querySelector(`.wishlist-content[data-id="${id}"]`);
        if (productDiv) productDiv.remove();

    } else {
        
        let productObj = {
            id: chossenItem.id,
            imgUrl : chossenItem.imgUrl,
            tittle: chossenItem.tittle,
            price: chossenItem.price,
            quantity: 1
        };
        productsInCart.push(productObj);

        el.innerHTML = "Remove from Cart";
        el.style.backgroundColor = "red";

        render_product(productObj);
    }

    save_products();
    updateCount(); 
}


function render_product(item) {
    let total = item.price * item.quantity;

    let content = `
        <div class="wishlist-content" data-id="${item.id}">
            <p class="proudct-name">${item.tittle}</p>
            <p class="proudct-price">price: $${item.price}</p>
            
            <div class="quantity">
                <button onclick="decrease(${item.id})">-</button>
                <span id="qty-${item.id}">${item.quantity}</span>
                <button onclick="increase(${item.id})">+</button>
            </div>

            <p class="proudct-price">total: $<span id="total-${item.id}">${total}</span></p>
        </div>
    `;

    const viewDiv = wishlistProduct.querySelector(".view");
    viewDiv.insertAdjacentHTML("beforebegin", content);
}


function increase(id) {
    let product = productsInCart.find(p => p.id == id);
    if (product) {
        product.quantity++;
        updateUI(product);
    }
    save_products();
    updateCount(); 
}

function decrease(id) {
    let product = productsInCart.find(p => p.id == id);
    if (product && product.quantity > 1) {
        product.quantity--;
        updateUI(product);
    }
    save_products();
    updateCount(); 
}


function updateUI(product) {
    document.getElementById(`qty-${product.id}`).innerHTML = product.quantity;
    document.getElementById(`total-${product.id}`).innerHTML = product.price * product.quantity;
}

window.onload = function () {
    
    let savedProducts = localStorage.getItem("productsInCart");
    if (savedProducts) {
        productsInCart = JSON.parse(savedProducts);
        productsInCart.forEach(item => {
            render_product(item);
        });
    }
    updateCount(); 
};


function save_products() {
    localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
}


function updateCount() {
    let count = productsInCart.reduce((acc, item) => acc + item.quantity, 0);
    document.getElementById("count").innerHTML = count;
}






