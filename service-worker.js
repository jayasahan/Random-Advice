chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.action === "fetchAdvice") {

    fetch("https://api.adviceslip.com/advice")
      .then((res) => res.json())
      .then((data) => {

        sendResponse({
          advice: data.slip.advice
        });

      });

    return true;
  }
});