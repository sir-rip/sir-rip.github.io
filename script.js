// ======================================
// ELEMENTS
// ======================================

const typingBox = document.getElementById("typingBox");
const practiceText = document.getElementById("practiceText");

const progress = document.getElementById("progress");

const keys = document.querySelectorAll(".key");

const colorButtons = document.querySelectorAll(".color");

const clearButton = document.getElementById("clearText");

const sampleButton = document.getElementById("loadSample");


// ======================================
// SAMPLE TEXT
// ======================================

const sampleParagraph = `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ।
ਪੰਜਾਬੀ ਇੱਕ ਬਹੁਤ ਹੀ ਸੁੰਦਰ ਭਾਸ਼ਾ ਹੈ।
ਨਿਯਮਿਤ ਅਭਿਆਸ ਕਰਨ ਨਾਲ ਟਾਈਪਿੰਗ ਦੀ ਗਤੀ ਅਤੇ ਸ਼ੁੱਧਤਾ ਦੋਵੇਂ ਵਿੱਚ ਸੁਧਾਰ ਹੁੰਦਾ ਹੈ।`;


// ======================================
// LOAD SAMPLE
// ======================================

sampleButton.addEventListener("click", () => {

    practiceText.value = sampleParagraph;

    typingBox.value = "";
    typingBox.disabled = false;

    progress.style.width = "0%";

    wpmDisplay.innerText = "0";
    cpmDisplay.innerText = "0";
    accuracyDisplay.innerText = "100%";
    errorsDisplay.innerText = "0";

    testStarted = false;
    startTime = null;

});

// ======================================
// CLEAR TEXT
// ======================================

clearButton.addEventListener("click", () => {

    practiceText.value = "";
    typingBox.value = "";
    typingBox.disabled = false;

    progress.style.width = "0%";

    wpmDisplay.innerText = "0";
    cpmDisplay.innerText = "0";
    accuracyDisplay.innerText = "100%";
    errorsDisplay.innerText = "0";

    testStarted = false;
    startTime = null;

});// ======================================
// COLOR SWITCHER
// ======================================

const colors = {

    yellow:"#FFD400",

    white:"#FFFFFF",

    green:"#00ff55",

    blue:"#00BFFF",

    red:"#ff4444",

    orange:"#ff9800",

    pink:"#ff4fd6"

};


colorButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        let className = button.classList[1];

        let selectedColor = colors[className];

        practiceText.style.color = selectedColor;

        typingBox.style.color = selectedColor;

        document.querySelectorAll(".punjabi").forEach(letter=>{

            letter.style.color = selectedColor;

        });

    });

});


// ======================================
// KEYBOARD HIGHLIGHT
// ======================================

document.addEventListener("keydown",(event)=>{

    let key = event.key.toLowerCase();

    document.querySelectorAll(".key").forEach(button=>{

        if(button.dataset.key===key){

            button.classList.add("active");

        }

    });

});



document.addEventListener("keyup",(event)=>{

    let key = event.key.toLowerCase();

    document.querySelectorAll(".key").forEach(button=>{

        if(button.dataset.key===key){

            button.classList.remove("active");

        }

    });

});


// ======================================
// TYPING TEST
// ======================================

const wpmDisplay = document.getElementById("wpm");
const cpmDisplay = document.getElementById("cpm");
const accuracyDisplay = document.getElementById("accuracy");
const errorsDisplay = document.getElementById("errors");

let testStarted = false;
let startTime = null;

typingBox.addEventListener("input", () => {

    // Start timer on first key press
    if (!testStarted) {
        testStarted = true;
        startTime = Date.now();

        if (!running) {
            startBtn.click();
        }
    }

    const original = practiceText.value;
    const typed = typingBox.value;

    let correct = 0;
    let errors = 0;

    for (let i = 0; i < typed.length; i++) {

        if (typed[i] === original[i]) {
            correct++;
        } else {
            errors++;
        }

    }

    // Progress
    let percent = (typed.length / original.length) * 100;
    if (percent > 100) percent = 100;
    progress.style.width = percent + "%";

    // Accuracy
    let accuracy = 100;

    if (typed.length > 0) {
        accuracy = Math.round((correct / typed.length) * 100);
    }

    accuracyDisplay.innerText = accuracy + "%";

    // Errors
    errorsDisplay.innerText = errors;

    // CPM
    cpmDisplay.innerText = correct;

    // WPM
    const minutes = (Date.now() - startTime) / 60000;

    let wpm = 0;

    if (minutes > 0) {
        wpm = Math.round((correct / 5) / minutes);
    }

    wpmDisplay.innerText = wpm;

});
// ======================================
// TAB PREVENTION
// ======================================

typingBox.addEventListener("keydown",(e)=>{

    if(e.key==="Tab"){

        e.preventDefault();

    }

});


// ======================================
// PLACEHOLDER SAMPLE
// ======================================

practiceText.value = sampleParagraph;

/*======================================
        TIMER
======================================*/

const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startTimer");

const pauseBtn = document.getElementById("pauseTimer");

const resetBtn = document.getElementById("resetTimer");

const timerButtons =
document.querySelectorAll(".timer-btn");

const customTime =
document.getElementById("customTime");

const customButton =
document.getElementById("setCustom");

let timer;

let selectedMinutes = 5;

let totalSeconds = selectedMinutes * 60;

let running = false;



/*======================================
UPDATE DISPLAY
======================================*/

function updateTimer(){

let minutes = Math.floor(totalSeconds/60);

let seconds = totalSeconds%60;

minutes = String(minutes).padStart(2,"0");

seconds = String(seconds).padStart(2,"0");

timerDisplay.innerText =

minutes + ":" + seconds;

}

updateTimer();



/*======================================
SELECT PRESET TIME
======================================*/

timerButtons.forEach(button=>{

button.addEventListener("click",()=>{

selectedMinutes =

parseInt(button.dataset.time);

totalSeconds =

selectedMinutes*60;

updateTimer();

});

});



/*======================================
CUSTOM TIME
======================================*/

customButton.addEventListener("click",()=>{

let value =

parseInt(customTime.value);

if(isNaN(value)) return;

if(value<1) return;

selectedMinutes=value;

totalSeconds=value*60;

updateTimer();

});



/*======================================
START TIMER
======================================*/

startBtn.addEventListener("click",()=>{

if(running) return;

running=true;

timer=setInterval(()=>{

if(totalSeconds>0){

totalSeconds--;

updateTimer();

}

else{

clearInterval(timer);

running=false;

timerFinished();

}

},1000);

});



/*======================================
PAUSE TIMER
======================================*/

pauseBtn.addEventListener("click",()=>{

clearInterval(timer);

running=false;

});



/*======================================
RESET
======================================*/
resetBtn.addEventListener("click", () => {

    clearInterval(timer);
    running = false;

    totalSeconds = selectedMinutes * 60;
    updateTimer();

    typingBox.disabled = false;
    typingBox.value = "";

    testStarted = false;
    startTime = null;

    progress.style.width = "0%";

    wpmDisplay.innerText = "0";
    cpmDisplay.innerText = "0";
    accuracyDisplay.innerText = "100%";
    errorsDisplay.innerText = "0";

});

/*======================================
END
======================================*/

function timerFinished(){

typingBox.disabled=true;

alert("Time Finished!");

}
