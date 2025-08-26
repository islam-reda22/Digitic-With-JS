var email = document.querySelector("#email");
var pass  = document.querySelector("#pass");
var btnLogin = document.querySelector("#login");

btnLogin.addEventListener("click", function(e){
    e.preventDefault();
    
    let users = JSON.parse(localStorage.getItem("users")) || [];

    
    let validUser = users.find(function(user){
        return user.email === email.value && user.password === pass.value;
    });

    if(validUser){
        setTimeout(function(){
            var saveUser = localStorage.setItem("loggedUserName" , validUser.firstName)
            alert("login successfully!");
            location.href = "index.html";
        }, 1500);
    }else{
        alert("Email or password incorrect");
        document.querySelector("form").reset();

    }
});
