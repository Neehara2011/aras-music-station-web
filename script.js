const uploadForm = document.getElementById("uploadForm");
const songInput = document.getElementById("song");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

uploadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    statusText.textContent =
        "The music station is getting ready! Audio separation will be available once the processing server is connected.";

    results.hidden = true;
});
