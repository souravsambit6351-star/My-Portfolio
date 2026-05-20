// THEME TOGGLE

const themeBtn = document.getElementById("theme-btn");

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-theme");

    themeBtn.innerHTML = "🌝";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    if(document.body.classList.contains("light-theme")){

        localStorage.setItem("theme","light");

        themeBtn.innerHTML = "🌝";

    }else{

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML = "🌚";
    }
});

// TYPING EFFECT

const textArray = [

    "Full Stack Intern",
    "Web Designer",
    "Frontend Developer",
    "Java Programmer"
];

let textIndex = 0;
let charIndex = 0;

const typingText = document.querySelector(".typing-text");

function typeText(){

    if(charIndex < textArray[textIndex].length){

        typingText.textContent +=
        textArray[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText,100);

    }else{

        setTimeout(eraseText,1500);
    }
}

function eraseText(){

    if(charIndex > 0){

        typingText.textContent =
        textArray[textIndex].substring(0,charIndex - 1);

        charIndex--;

        setTimeout(eraseText,50);

    }else{

        textIndex++;

        if(textIndex >= textArray.length){

            textIndex = 0;
        }

        setTimeout(typeText,300);
    }
}

document.addEventListener("DOMContentLoaded", () => {

    if(textArray.length){

        setTimeout(typeText,500);
    }
});