function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "") {
    alert("enter your Name");
    return false;
  }

  if (email === "") {
    alert("Please enter Your Write email!");
    return false;
  }

  if (message === "") {
    alert("enter the message");
    return false;
  }

  alert("ok Thanks!");
  return true;
}