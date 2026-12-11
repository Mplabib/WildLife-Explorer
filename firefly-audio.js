
const speech = window.speechSynthesis;
let currentUtterance = null;

function getFireflyText() {
    return document.querySelector(".hero-content > p:last-of-type").innerText;
}

function speakFirefly() {
    if (speech.speaking) {
        speech.cancel();
    }

    const language = document.getElementById("language").value;

    const utterance = new SpeechSynthesisUtterance(getFireflyText());
    utterance.lang = language === "bn" ? "bn-BD" : "en-US";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    currentUtterance = utterance;

    const voices = speech.getVoices();

    if (language === "bn") {
        const banglaVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith("bn")
        );

        if (!banglaVoice) {
            alert("No Bangla voice is available on this device. Please install a Bangla text-to-speech voice.");
            return;
        }

        utterance.voice = banglaVoice;
    }

    speech.speak(utterance);
}

function pauseFirefly() {
    if (speech.speaking && !speech.paused) {
        speech.pause();
    }
}

function stopFirefly() {
    speech.cancel();
}
