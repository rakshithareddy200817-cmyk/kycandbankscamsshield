const analyseButton = document.getElementById("analyse");
const messageBox = document.getElementById("message");
const resultBox = document.getElementById("result");

analyseButton.addEventListener("click", async () => {
  const message = messageBox.value.trim();

  if (!message) {
    resultBox.className = "result show";
    resultBox.textContent = "Please paste a message first.";
    return;
  }

  analyseButton.disabled = true;
  analyseButton.textContent = "Analysing...";

  resultBox.className = "result show";
  resultBox.textContent = "AI is checking your message...";

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Analysis failed.");
    }

    resultBox.textContent = "AI SCAM ANALYSIS\n\n" + data.analysis;
  } catch (error) {
    resultBox.textContent = "Unable to analyse the message: " + error.message;
  } finally {
    analyseButton.disabled = false;
    analyseButton.textContent = "Analyse message";
  }
});
