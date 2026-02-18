async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (!text.trim()) return;

    const res = await fetch("/translate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text: text,
            source: source,
            target: target
        })
    });

    const data = await res.json();

    document.getElementById("outputText").value =
        data.translated || "Error translating...";
}


function copyText(id) {
    const el = document.getElementById(id);
    navigator.clipboard.writeText(el.value);
}


function speakText(id) {
    const text = document.getElementById(id).value;
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
}
