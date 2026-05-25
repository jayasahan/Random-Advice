const advice = document.getElementById("advice");

const generateBtn =
  document.getElementById("generate");

const increaseBtn =
  document.getElementById("increase");

const decreaseBtn =
  document.getElementById("decrease");

let currentFontSize = 18;

generateBtn.addEventListener(
  "click",
  () => {

    advice.textContent =
      "Loading advice...";

    chrome.runtime.sendMessage(

      { action: "fetchAdvice" },

      (response) => {

        if (
          chrome.runtime.lastError || !response || !response.advice
        ) {

          advice.textContent =
            "Something went wrong. Please try again.";

          return;
        }

        advice.textContent =
          `"${response.advice}"`;
      }
    );
  }
);

increaseBtn.addEventListener(
  "click",
  () => {

    currentFontSize += 2;

    advice.style.fontSize =
      currentFontSize + "px";
  }
);

decreaseBtn.addEventListener(
  "click",
  () => {

    if (currentFontSize > 12) {

      currentFontSize -= 2;

      advice.style.fontSize =
        currentFontSize + "px";
    }
  }
);