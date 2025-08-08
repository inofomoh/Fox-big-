
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  const promptInput = document.getElementById("prompt");
  const resultDiv = document.getElementById("result");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const prompt = promptInput.value.trim();
    if (!prompt) return;

    resultDiv.innerHTML = "<p><em>Generating, please wait...</em></p>";

    try {
      const response = await fetch("https://hostify-backend-1.onrender.com/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt })
      });

      if (!response.ok) throw new Error("Server error");

      const data = await response.json();
      resultDiv.innerHTML = `<pre><code>${data.result}</code></pre>`;
    } catch (error) {
      resultDiv.innerHTML = "<p style='color:red;'>Error: No response from backend or invalid request.</p>";
      console.error(error);
    }
  });
});
