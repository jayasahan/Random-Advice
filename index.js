const btn = document.getElementById("btn");
const advice = document.getElementById("advice");

btn.addEventListener("click", () => {

  chrome.runtime.sendMessage(
    { action: "fetchAdvice" },

    (response) => {
      advice.textContent = response.advice;
    }
  );

});