let btn = document.querySelector("#btn");  
let output = document.querySelector("#output"); 
let voice = document.querySelector("#voice");

function speak(text) {
    let text_Speak = new SpeechSynthesisUtterance(text);
    text_Speak.rate = 1;
    text_Speak.pitch = 1;
    text_Speak.volume = 1;
    text_Speak.lang = "en-GB";
    window.speechSynthesis.speak(text_Speak);
}

function wishMe() {
    let day = new Date();
    let hour = day.getHours();
    if (hour >= 0 && hour < 12) {
        speak("Good Morning sir, how can I help you?");
    } else if (hour >= 12 && hour < 16) {
        speak("Good Afternoon sir, how can I help you?");
    } else {
        speak("Good Evening sir, how can I help you?");
    }
}

window.addEventListener("load", () => {
    setTimeout(() => {
        wishMe();
    }, 1000);
});

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition; 
let recognition = new speechRecognition();

let isListening = false;

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript; 
    if (output) {
        output.innerText = transcript;
    }
    console.log(transcript);
    takeComand(transcript);
};

btn.addEventListener("click", () => {
    if (!isListening) {
        recognition.start();
        isListening = true;
        if (output) {
            output.innerText = "🎤 Listening...";
        }
        if (btn) { btn.style.display = "none"; } 
        if (voice) { voice.style.display = "block"; }
    }
});

recognition.onend = () => {
    isListening = false;
};

function takeComand(message) {
    message = message.toLowerCase();   
    if (message.includes("hello") || message.includes("hi")) {
        speak("Hello sir, how can I assist you today?");
    } 
    else if (message.includes("how are you")) {
        speak("I am fine sir, thank you for asking. How can I assist you today?");
    } 
    else if (message.includes("who are you")) {
        speak("My name is Jarvish, your virtual assistant, created by Mister Lakshya.");
    }
    else if (message.includes("open youtube")) {
        window.open("https://www.youtube.com", "_blank");
        speak("Opening YouTube for you.");
    }
    else if (message.includes("open google")) {
        window.open("https://www.google.com", "_blank");
        speak("Opening google for you.");
    }
    else if (message.includes("open facebook")) {
        window.open("https://www.facebook.com", "_blank");
        speak("Opening facebook for you.");
    }
    else if (message.includes("open calculator")) {
        speak("Sorry, I cannot open the calculator directly from browser. But I can help you with an online calculator.");
        window.open("https://www.google.com/search?q=online+calculator", "_blank");
    }
    else if (message.includes("time")) {
        let now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        hours = hours ? hours : 12;
        let timeString = `${hours} ${minutes < 10 ? "0" + minutes : minutes} ${ampm}`;
        speak("The current time is " + timeString);
    }
    else {
        speak(`This is what I found on the internet regarding your query ${message.replace("jarvish", "")}`);
        const q = encodeURIComponent(message.replace("jarvish", ""));
        window.open(`https://www.google.com/search?q=${q}`, "_blank");
    }
}
