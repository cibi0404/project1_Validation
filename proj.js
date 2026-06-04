let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  if (name == "" || email == "" || password == "") {
    alert("Please fill the deatils");
    return;
  }

  if (password.length < 6) {
    alert("Password Character must be greater than 6");
    return
  }
  if(!email.includes("@") || !email.includes(".")){
    alert("Please enter a valid email!")
    return
}
alert("Registered Successfully! ✅")

});
