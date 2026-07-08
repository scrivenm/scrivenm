const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");

if (factButton && factText) {
  factButton.addEventListener("click", () => {
    factText.hidden = !factText.hidden;
  });
}
