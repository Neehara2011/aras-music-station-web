
const uploadForm = document.getElementById("uploadForm");
const songInput = document.getElementById("song");
const statusText = document.getElementById("status");
const submitButton = document.getElementById("submitButton");
const results = document.getElementById("results");

const vocalsAudio = document.getElementById("vocals");
const instrumentalAudio = document.getElementById("instrumental");

const downloadVocals = document.getElementById("downloadVocals");
const downloadInstrumental = document.getElementById("downloadInstrumental");

uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const file = songInput.files[0];

    if (!file) {
        statusText.textContent = "Please choose a song first.";
        return;
    }

    const formData = new FormData();
    formData.append("song", file);

    submitButton.disabled = true;
    submitButton.textContent = "Separating...";
    statusText.textContent = "Uploading your song. Please wait!";
    results.hidden = true;

    try {
        const response = await fetch("/separate", {
            method: "POST",
            body: formData
        });

        statusText.textContent = "Separating your audio... This may take a few minutes.";

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        vocalsAudio.src = data.vocals;
        instrumentalAudio.src = data.instrumental;

        vocalsAudio.load();
        instrumentalAudio.load();

        downloadVocals.href = data.vocals;
        downloadInstrumental.href = data.instrumental;

        results.hidden = false;
        statusText.textContent = "Your tracks are ready! Enjoy your music!";

    } catch (error) {
        statusText.textContent = error.message || "Something went wrong. Please try again.";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Separate audio";
    }
});
