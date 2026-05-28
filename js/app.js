const play = document.getElementById ('playbutt');
const pause = document.getElementById ('pausebutt');
const restart = document.getElementById ('restartbutt');
whenPlay ()
function whenPlay () {
    play.addEventListener ('click', playButton);
    pause.addEventListener ('click', pauseButton);
    restart.addEventListener ('click', restartButton)
    let chronOn = false;
    let timeRef = Date.now ();
    let acuVal = 0;
    let chron = setInterval (() => {
        let timeBox = document.getElementById ('time');
        if (chronOn) {
            acuVal += Date.now () - timeRef;
        }
        timeRef = Date.now ();
        timeBox.innerHTML = formatMS (acuVal);
    }, 1000/60);
    function formatMS (timeMilliSecond) {
        let miliSecond = timeMilliSecond % 1000;
        let solutionTime = Math.floor (((timeMilliSecond - miliSecond) / 1000))
        let second = Math.floor (solutionTime % 60);
        let minute = Math.floor ((solutionTime / 60) % 60);
        let hour = Math.floor ((solutionTime / 60 / 60));
        Number.prototype.zeros = function (num) {
            return (this + "").padStart (num, 0);
        }
        return `${hour.zeros (2)}:${minute.zeros (2)}:${second.zeros (2)}:${miliSecond.zeros (3)}`;
    }
    function playButton (e) {
        if (!chronOn) {
            chronOn = true;
        }
    }
    function pauseButton (e) {
        if (chronOn) {
            chronOn = false;
        }
    }
    function restartButton (e) {
        pauseButton ()
        acuVal = 0;
        chron = 0
    }
}
