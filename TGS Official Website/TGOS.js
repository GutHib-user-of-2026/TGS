let isVirusRunning = false;

function start() {
    isVirusRunning = true;
    console.log("There Is A Virus Running on your computer! --TGOS");
}

function virusAttack() {
    if (isVirusRunning) {
        console.error("Pizza!")

        document.getElementById("VirusAttacks").innerHTML += "<p><b>From: Unknown</b> I have your Computer at my Disposal!</p>"

        alert("DIE")

        window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank");
    }
}

function stopVirus() {
    isVirusRunning = false;
    console.warn("Virus Stopped! --TGOS");
}

function executeCommand() {
    let command = document.getElementById("commandInput").value;

    if (command == "Killtask TGOS") {
        let response = window.prompt("Are you sure you want to kill TGOS? (y/n)");

        if (response == "y") {
            window.open("https://tgos_deletion_screen.oneapp.dev/", "_blank")
        }
        else if (response == "n") {
            alert("ok");
        }
        else {
            alert("Invalid Response");
        }
    }
    else if (command == "Killtask Game.js") {
        let response = window.prompt("Are you sure you want to kill Game.js? (y/n)");

        if (response == "y") {
            stopVirus();
        }
        else if (response == "n") {
            alert("ok");
        }
        else {
            alert("Invalid Response");
        }
    }
    else {
        alert("Unknown Command");
    }
}


setInterval(virusAttack, 5000);