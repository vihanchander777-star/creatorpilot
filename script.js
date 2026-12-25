
const API_URL = "https://creatorpilot-ai.vihanchander777.workers.dev/generate";

async function generateWithAI(tool, data, outputId) {
  const output = document.getElementById(outputId);
  output.textContent = "Generating with AI...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tool, ...data })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || "AI generation failed.");
    }

    output.textContent = result.result;
  } catch (error) {
    output.textContent = "Error: " + error.message;
  }
}

function generateIdeas() {
  generateWithAI("ideas", {
    topic: document.getElementById("ideaNiche").value,
    format: document.getElementById("ideaFormat").value
  }, "ideaResults");
}

function generateTitles() {
  generateWithAI("titles", {
    topic: document.getElementById("titleTopic").value
  }, "titleResults");
}

function generateDescription() {
  generateWithAI("description", {
    topic: document.getElementById("descriptionTopic").value,
    details: document.getElementById("descriptionDetails").value
  }, "descriptionResults");
}

function generateShort() {
  generateWithAI("shorts", {
    topic: document.getElementById("shortTopic").value,
    style: document.getElementById("shortStyle").value
  }, "shortResults");
}

function addCalendarItem() {
  const title = document.getElementById("calendarTitle").value.trim();
  const date = document.getElementById("calendarDate").value;

  if (!title || !date) {
    document.getElementById("calendarResults").textContent =
      "Enter a title and date first.";
    return;
  }

  const items = JSON.parse(localStorage.getItem("creatorCalendar") || "[]");
  items.push({ title, date });
  localStorage.setItem("creatorCalendar", JSON.stringify(items));
  generateCalendar();
}

function generateCalendar() {
  const output = document.getElementById("calendarResults");
  const items = JSON.parse(localStorage.getItem("creatorCalendar") || "[]");

  output.textContent = items.length
    ? items.map(item => `${item.date} — ${item.title}`).join("\n")
    : "No calendar items yet.";
}

generateCalendar();
