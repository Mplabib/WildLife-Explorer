
const description = document.querySelector(".hero-description").textContent;

function speakDescription() {
    const language = document.getElementById("voice-language").value;

    speechSynthesis.cancel();

    const voices = speechSynthesis.getVoices();

    const selectedVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("bn")
    );

    if (language === "bn-BD" && !selectedVoice) {
        alert("No Bangla voice is available on this computer. Please install a Bengali voice first.");
        return;
    }

    const voice = new SpeechSynthesisUtterance(description);

    if (language === "bn-BD") {
        voice.voice = selectedVoice;
        voice.lang = selectedVoice.lang;
    } else {
        voice.lang = "en-US";
    }

    voice.rate = 0.9;

    speechSynthesis.speak(voice);
}

function pauseDescription() {
    speechSynthesis.pause();
}

function stopDescription() {
    speechSynthesis.cancel();
}
