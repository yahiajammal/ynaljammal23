function checkForm(event) {

    var name = document.getElementById("fullName").value;
    var email = document.getElementById("email").value;
    var country = document.getElementById("country").value;
    var comments = document.getElementById("comments").value;


    if (name == "" || email == "" || country == "" || comments == "") {

        alert("Please fill in all fields.");
        event.preventDefault();
        return false;

    } else {

        alert("Thank you " + name + "! Your message was sent.");

        document.getElementById("fullName").value = "";
        document.getElementById("email").value = "";
        document.getElementById("country").value = "";
        document.getElementById("comments").value = "";

        event.preventDefault();
        return true;
    }
}
