
function getHerculesBeetleText() {
    return document.querySelector(
        ".hero-content > p:not(.scientific-name)"
    ).innerText;
}

function speakIntroduction() {
    if (!("speechSynthesis" in window)) {
        alert("Sorry, your browser does not support voice narration.");
        return;
    }

    window.speechSynthesis.cancel();

    const text = getHerculesBeetleText();
    const speech = new SpeechSynthesisUtterance(text);
    const language = document.getElementById("language").value;

    speech.lang = language;

    const voices = window.speechSynthesis.getVoices();

    if (language === "bn-BD") {
        const banglaVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith("bn")
        );

        if (!banglaVoice) {
            alert("Bangla voice is not available on your device.");
            return;
        }

        speech.voice = banglaVoice;
    }

    window.speechSynthesis.speak(speech);
}

function pauseSpeech() {
    window.speechSynthesis.pause();
}

function stopSpeech() {
    window.speechSynthesis.cancel();
}
