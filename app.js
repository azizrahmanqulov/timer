
let alarm = document.getElementById("alarm");
let timer = document.getElementById("hi");
let start = document.getElementById("start");
let stopBtn= document.getElementById("stop");
let resume = document.getElementById("resume")
let interval;
let vaqt;

stopBtn.addEventListener("click",()=>{
clearInterval(interval)
interval= null
})

start.addEventListener("click",()=>{

    vaqt = +prompt("timer vaqtini tanlang")
    

    interval= setInterval(() => {
        timer.innerHTML= vaqt;
        vaqt--;
    
        if (vaqt ===-1){
            clearInterval(interval)
            timer.innerHTML="vaqt tugadi"
            alarm.play()
        }
    },1000);
});


resume.addEventListener("click", () => {
    if (interval && vaqt < 0) return;

    interval = setInterval(() => {
        timer.innerHTML = vaqt;
        vaqt--;

        if (vaqt < 0) {
            clearInterval(interval);
            interval = null;
            timer.innerHTML = "Vaqt tugadi";
            alarm.play();
        }
    }, 1000);
});
