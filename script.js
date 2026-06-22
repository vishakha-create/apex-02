/* Contact Form Validation */

document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("formError");

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === "" ||
       email === "" ||
       message === "") {

        error.textContent =
        "All fields are required.";

        return;
    }

    if(!emailPattern.test(email)) {

        error.textContent =
        "Please enter a valid email.";

        return;
    }

    error.style.color = "green";

    error.textContent =
    "Form submitted successfully!";

});


/* Dynamic To-Do List */

function addTask(){

    let input =
    document.getElementById("taskInput");

    let task = input.value.trim();

    if(task === ""){

        alert("Enter a task.");

        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML = `
        ${task}
        <button onclick="this.parentElement.remove()">
            Delete
        </button>
    `;

    document.getElementById("taskList")
            .appendChild(li);

    input.value = "";
}