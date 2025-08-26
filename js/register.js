var fName = document.querySelector("#firstName");
var lName  = document.querySelector("#lastName");
var email  = document.querySelector("#email");
var pass   = document.querySelector("#pass");
var btnRegister = document.querySelector("#register");

btnRegister.addEventListener("click", function(e){
    e.preventDefault();

    
    if(fName.value === "" || lName.value === "" || email.value === "" || pass.value === ""){
        alert("من فضلك املى كل البيانات");
        return;  
    }
    

    let existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    let newUser = {
        firstName : fName.value,
        lastName  : lName.value,
        email     : email.value,
        password  : pass.value
    };

    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    
    document.querySelector("form").reset();

    setTimeout(function(){
        alert("User added successfully!");
        location.href = "login.html";
    }, 1500);
});
