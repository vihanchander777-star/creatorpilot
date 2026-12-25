
function getValue(id) {
  return document.getElementById(id).value.trim();
}

function showResults(id, items) {
  const container = document.getElementById(id);
  container.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "result-card";

    const text = document.createElement("p");
    text.textContent = item;

    const copy = document.createElement("button");
    copy.className = "copy-btn";
    copy.textContent = "Copy";

    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(item);
        copy.textContent = "Copied!";
      } catch {
        copy.textContent = "Copy unavailable";
      }
    };

    card.appendChild(text);
    card.appendChild(copy);
    container.appendChild(card);
  });
}

function generateIdeas() {
  const niche = getValue("ideaNiche");
  const format = getValue("ideaFormat");

  if (!niche) {
    alert("Enter your channel topic first.");
    return;
  }

  const ideas = format === "shorts"
    ? [
        `The funniest thing about ${niche}`,
        `When ${niche} goes completely wrong`,
        `5 things only ${niche} fans understand`,
        `A surprising twist about ${niche}`,
        `POV: Your day is all about ${niche}`
      ]
    : [
        `The complete beginner's guide to ${niche}`,
        `10 things you should know about ${niche}`,
        `I tried ${niche}: Here's what happened`,
        `Common mistakes people make with ${niche}`,
        `The truth about ${niche}`
      ];

  showResults("ideaResults", ideas);
}

function generateTitles() {
  const topic = getValue("titleTopic");

  if (!topic) {
    alert("Enter a video topic first.");
    return;
  }

  const titles = [
    `You Won't Believe What Happened With ${topic}`,
    `5 Things You Need to Know About ${topic}`,
    `The Truth About ${topic}`,
    `I Tried ${topic}... Here's What Happened`,
    `Everything Changed After This ${topic} Moment`
  ];

  showResults("titleResults", titles);
}

function generateDescription() {
  const topic = getValue("descriptionTopic");

  if (!topic) {
    alert("Enter your video topic first.");
    return;
  }

  const description =
`Welcome back to the channel!

In today's video, we're talking about ${topic}.

Watch until the end and let us know your favourite part in the comments.

If you enjoyed this video:
- Like the video
- Subscribe for more content
- Share it with a friend

#YouTube #${topic.replace(/[^a-zA-Z0-9]/g, "")} #Creator`;

  showResults("descriptionResults", [description]);
}

function generateShort() {
  const topic = getValue("shortTopic");

  if (!topic) {
    alert("Enter your Shorts topic first.");
    return;
  }

  const plan = [
    `HOOK (0–3 seconds): Start with a surprising question about ${topic}.`,
    `SETUP (3–10 seconds): Introduce the situation quickly.`,
    `MAIN MOMENT (10–25 seconds): Show the funniest, most interesting or useful part.`,
    `ENDING (25–35 seconds): Finish with a twist or memorable payoff.`,
    `CALL TO ACTION: Invite viewers to comment or subscribe.`
  ];

  showResults("shortResults", plan);
}

function getSavedCalendar() {
  try {
    return JSON.parse(localStorage.getItem("creatorPilotCalendar")) || [];
  } catch {
    return [];
  }
}

function saveCalendar(items) {
  localStorage.setItem("creatorPilotCalendar", JSON.stringify(items));
}

function renderCalendar() {
  const container = document.getElementById("calendarResults");
  container.innerHTML = "";

  const items = getSavedCalendar();

  if (items.length === 0) {
    container.textContent = "No videos planned yet.";
    return;
  }

  items.sort((a, b) => a.date.localeCompare(b.date));

  items.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "result-card";

    const title = document.createElement("p");
    title.textContent = `${item.date} — ${item.title}`;

    const remove = document.createElement("button");
    remove.className = "delete-btn";
    remove.textContent = "Remove";

    remove.onclick = () => {
      const updated = getSavedCalendar();
      updated.splice(index, 1);
      saveCalendar(updated);
      renderCalendar();
    };

    card.appendChild(title);
    card.appendChild(remove);
    container.appendChild(card);
  });
}

function addCalendarItem() {
  const title = getValue("calendarTitle");
  const date = getValue("calendarDate");

  if (!title || !date) {
    alert("Enter both a video title and upload date.");
    return;
  }

  const items = getSavedCalendar();
  items.push({ title, date });
  saveCalendar(items);

  document.getElementById("calendarTitle").value = "";
  document.getElementById("calendarDate").value = "";

  renderCalendar();
}

renderCalendar();
