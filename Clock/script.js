// shows a current live time

const updateClock = () => {
    let nowTime = new Date(); // read the current time 

    let readableTime = nowTime.toLocaleTimeString();
    $("#clock").text(readableTime);
}

setInterval(updateClock, 1000);



// Creating a StopWatch

// core part of stopwatch
let startTime = 0; 
let elapsedTime = 0; 
let timer;

const start = () => {

    if (timer) return;

    startTime = Date.now() - elapsedTime;

    timer = setInterval(() => {
        elapsedTime = Date.now() - startTime;

        let hours = Math.floor(elapsedTime / 3600000);
        let minutes = Math.floor((elapsedTime % 3600000) / 60000);
        let seconds = Math.floor((elapsedTime % 60000) / 1000);

        $("#display").text(
            `${String(hours).padStart(2, "0")}: ${String(minutes).padStart(2, "0")}: 
            ${String(seconds).padStart(2, "0")}`
        ); // padStart() is string method 
    }, 100);
}

// pause time
const pause = () => {
    clearInterval(timer);
    timer = null;
}

// reset time
const reset = () => {
    clearInterval(timer);
    timer = null;
    elapsedTime = 0;
    startTime = 0;

    $("#display").text("00: 00: 00");
}


$("#pause").on("click", pause);
$("#start").on("click", start);
$("#reset").on("click", reset);