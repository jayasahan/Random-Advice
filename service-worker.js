chrome.runtime.onMessage.addListener(
  (request, sender, sendResponse) => {

    if (
      request.action === "fetchAdvice"
    ) {

      fetch(
        "https://api.adviceslip.com/advice"
      )

      .then((response) =>
        response.json()
      )

      .then((data) => {

        sendResponse({

          advice:
            data.slip.advice
        });
      })

      .catch(() => {

        sendResponse({

          advice:
            "Failed to fetch advice."
        });
      });

      return true;
    }
  }
);