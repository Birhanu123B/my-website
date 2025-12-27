function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let error = document.getElementById("error");

    if (name === "" || email === "" || message === "") {
        error.innerHTML = "All fields are required!";
        return false;
    }

    error.innerHTML = "";
    alert("Form submitted successfully!");
    return true;
}
