const start = document.getElementById("start");
const pause = document.getElementById("pause");
const reset = document.getElementById("reset");
const timer = document.getElementById("timer");

let timeLeft = 1500;
let interval;

/* TODO:
    Need to figure out a way to make the timer
    be able to adjust the initial time before start.
*/

// const setTimer = () => {
//     const mins = 
// }

const updateTimer= () => {
    const mins = Math.floor(timeLeft/60);
    const sec = timeLeft % 60;

    timer.innerHTML = 
    `${mins.toString().padStart(2,"0")}:${sec.toString().padStart(2,"0")}`;

};

const startTimer = () => {
    interval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if(timeLeft === 0){
            clearInterval(interval);
            alert("Time's up!");
            timeLeft = 1500;
            updateTimer();
        }
    }, 1000)
};

const pauseTimer = () => {
    clearInterval(interval);
    interval = null;
}

const resetTimer = () => {
    clearInterval(interval);
    timeLeft = 1500;
    updateTimer();
};

start.addEventListener("click", startTimer);
pause.addEventListener("click", pauseTimer);
reset.addEventListener("click", resetTimer);