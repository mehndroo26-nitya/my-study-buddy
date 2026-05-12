// Welcome Message

function welcomeMessage(){

    alert("Welcome to My Study Buddy Community!");
}

// Book Form Submission

const form = document.getElementById("bookForm");

if(form){

    form.addEventListener("submit", function(event){

        event.preventDefault();

        alert("Your book has been posted successfully!");

        form.reset();
    });
}

// DARK MODE

const darkBtn = document.getElementById("darkModeBtn");

if(darkBtn){

    darkBtn.addEventListener("click", function(){

        document.body.classList.toggle("dark-mode");
    });
}