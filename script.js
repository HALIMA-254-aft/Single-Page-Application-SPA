const form = document.getElementById("search-form");
const input = document.getElementById("word-input");
const results = document.getElementById("results");
const errorMessage = document.getElementById("error-message");

// Event Listener
form.addEventListener("submit", handleSearch);

// Handle form submission
function handleSearch(event) {
  event.preventDefault();
  const word = input.value.trim();

  clearUI();

  if (!word) {
    showError("Please enter a word.");
    return;
  }

  fetchWordData(word);
}

// Fetch data from API
function fetchWordData(word) {
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Word not found.");
      }
      return response.json();
    })
    .then(data => displayWord(data))
    .catch(error => showError(error.message));
}

// Display word data
function displayWord(data) {
  const wordData = data[0];
  const meaning = wordData.meanings[0];
  const definition = meaning.definitions[0];

  const pronunciation =
    wordData.phonetics.find(p => p.text)?.text || "N/A";

  const audioSrc =
    wordData.phonetics.find(p => p.audio)?.audio || null;

  const synonyms =
    definition.synonyms && definition.synonyms.length > 0
      ? definition.synonyms.join(", ")
      : "No synonyms available";

  results.innerHTML = `
    <div class="word">
      <h2>${wordData.word}</h2>
      <p><strong>Pronunciation:</strong> ${pronunciation}</p>
      <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
      <p><strong>Definition:</strong> ${definition.definition}</p>
      <p><strong>Synonyms:</strong> ${synonyms}</p>
      ${
        audioSrc
          ? `<audio controls>
               <source src="${audioSrc}" type="audio/mpeg" />
             </audio>`
          : ""
      }
    </div>
  `;
}

// Error handling
function showError(message) {
  errorMessage.textContent = message;
}

// Clear previous results
function clearUI() {
  errorMessage.textContent = "";
  results.innerHTML = "";
}
