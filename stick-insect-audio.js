
const speech = window.speechSynthesis;

function getStickInsectText() {
    return document.querySelector(".hero-content > p:last-of-type").innerText;
}

function speakStickInsect() {
    speech.cancel();

    const language = document.getElementById("language").value;
    const utterance = new SpeechSynthesisUtterance(getStickInsectText());

    utterance.lang = language === "bn" ? "bn-BD" : "en-US";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    if (language === "bn") {
        const voices = speech.getVoices();
        const banglaVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith("bn")
        );

        if (!banglaVoice) {
            alert("No Bangla voice is available on this device.");
            return;
        }

        utterance.voice = banglaVoice;
    }

    speech.speak(utterance);
}

function pauseStickInsect() {
    if (speech.speaking && !speech.paused) {
        speech.pause();
    }
}

function stopStickInsect() {
    speech.cancel();
}
