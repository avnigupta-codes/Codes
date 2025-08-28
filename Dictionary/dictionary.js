
let score = 0; 


async function getWordMeaning() {
  const word = document.getElementById("wordInput").value.trim();
  const resultBox = document.getElementById("result");
  const scoreDisplay = document.getElementById("scoreDisplay");

  if (word === "") {
    resultBox.innerHTML = "<p>Please enter a word.</p>";
    return;
  }

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    
    if (!response.ok) throw new Error("Word not found");

    const data = await response.json();
    const definition = data[0].meanings[0].definitions[0].definition;
    const partOfSpeech = data[0].meanings[0].partOfSpeech;
    const phonetic = data[0].phonetics[0]?.text || "Not available";
    const audio = data[0].phonetics[0]?.audio || "";

    
    score++;
    scoreDisplay.innerHTML = `<strong>Score:</strong> ${score}`;

    
    resultBox.innerHTML = `
      <h2>${word}</h2>
      <p><strong>Phonetic:</strong> ${phonetic}</p>
      <p><strong>Part of Speech:</strong> ${partOfSpeech}</p>
      <p><strong>Meaning:</strong> ${definition}</p>
      ${audio ? `<button onclick="playAudio('${audio}')">🔊 Listen</button>` : ""}
    `;
  } catch (error) {
    resultBox.innerHTML = `<p>❌ Word not found. Try another word.</p>`;
  }
}


function playAudio(url) {
  let audio = new Audio(url);
  audio.play();
}


document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");

  if (html.getAttribute("data-theme") === "light") {
    html.setAttribute("data-theme", "dark");
    toggleBtn.innerText = "☀️ Light Mode";
  } else {
    html.setAttribute("data-theme", "light");
    toggleBtn.innerText = "🌙 Dark Mode";
  }
});
