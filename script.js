
function value(id) {
  return document.getElementById(id).value.trim();
}

function render(id, items) {
  const box = document.getElementById(id);
  box.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "result-card";

    const heading = document.createElement("h3");
    heading.textContent = `Result ${index + 1}`;

    const content = document.createElement("p");
    content.textContent = item;

    const copy = document.createElement("button");
    copy.className = "copy-btn";
    copy.textContent = "Copy result";

    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(item);
        copy.textContent = "Copied!";
      } catch {
        copy.textContent = "Copy unavailable";
      }
    };

    card.append(heading, content, copy);
    box.appendChild(card);
  });
}

function generateIdeas() {
  const niche = value("ideaNiche");
  const format = value("ideaFormat");

  if (!niche) return alert("Enter a channel topic.");

  const concepts = format === "shorts" ? [
    ["The Unexpected Twist", "Start with an ordinary situation about TOPIC, then reveal a surprising ending."],
    ["POV: TOPIC", "Show a relatable situation from the viewer's perspective."],
    ["Expectation vs Reality", "Compare what people expect from TOPIC with what actually happens."],
    ["Three Types of People", "Introduce three funny or interesting personalities related to TOPIC."],
    ["The Big Mistake", "Show a common mistake people make with TOPIC and how to avoid it."],
    ["One-Minute Challenge", "Create a quick challenge involving TOPIC."],
    ["Things Nobody Tells You", "Reveal three lesser-known facts about TOPIC."],
    ["A Day With TOPIC", "Show a fast-paced mini-story around TOPIC."],
    ["The Impossible Choice", "Give viewers two funny or difficult choices about TOPIC."],
    ["The Ultimate Test", "Put an idea related to TOPIC to the test and reveal the result."]
  ] : [
    ["Beginner's Guide", "Explain TOPIC from the basics through practical examples."],
    ["Myth vs Reality", "Investigate five popular beliefs about TOPIC."],
    ["Complete Challenge", "Build a challenge around TOPIC and document the process."],
    ["Top Ten List", "Rank ten interesting examples related to TOPIC."],
    ["Common Mistakes", "Explain mistakes beginners make with TOPIC."],
    ["Deep Dive", "Explore the history, details and interesting facts about TOPIC."],
    ["Comparison", "Compare two approaches to TOPIC using clear criteria."],
    ["Tutorial", "Teach viewers how to approach TOPIC step by step."],
    ["Case Study", "Explore an example involving TOPIC and what can be learned."],
    ["Questions Answered", "Answer ten common questions about TOPIC."]
  ];

  const results = concepts.map((idea, i) =>
    `${i + 1}. ${idea[0]}: ${idea[1].replaceAll("TOPIC", niche)}\n\nHOOK: "Have you ever wondered about ${niche}?"\n\nSTORYLINE: Introduce the situation, show the main example, build interest and finish with a useful or entertaining payoff.\n\nENDING: Ask viewers what they think about ${niche}.`
  );

  render("ideaResults", results);
}

function generateTitles() {
  const topic = value("titleTopic");
  if (!topic) return alert("Enter a video topic.");

  const patterns = [
    `The Truth About ${topic}`,
    `10 Things You Didn't Know About ${topic}`,
    `I Tried ${topic} — Here's What Happened`,
    `The Biggest Mistake People Make With ${topic}`,
    `${topic}: Beginner's Guide`,
    `What Happens When You Try ${topic}?`,
    `Everything You Need to Know About ${topic}`,
    `Why Is Everyone Talking About ${topic}?`,
    `${topic}: Expectations vs Reality`,
    `5 Surprising Facts About ${topic}`
  ];

  render("titleResults", patterns);
}

function generateDescription() {
  const topic = value("descriptionTopic");
  const details = value("descriptionDetails");

  if (!topic) return alert("Enter a video topic.");

  const hashtag = topic.replace(/[^a-zA-Z0-9]/g, "");

  const description =
`🎬 ${topic} | Watch the full video!

Welcome back to the channel!

${details || `In this video, we explore ${topic}, share interesting moments and take a closer look at what makes this topic worth watching.`}

📌 IN THIS VIDEO:
• An introduction to ${topic}
• Main highlights and important moments
• Interesting information and examples
• A conclusion with key takeaways

💬 JOIN THE DISCUSSION:
What was your favourite part? Share your thoughts in the comments.

👍 SUPPORT THE CHANNEL:
• Like this video if you enjoyed it.
• Subscribe for more videos.
• Share this video with someone who would enjoy it.

🔔 Turn on notifications for future uploads.

#${hashtag} #YouTube #ContentCreator #Entertainment`;

  render("descriptionResults", [description]);
}

function generateShort() {
  const topic = value("shortTopic");
  const style = value("shortStyle");

  if (!topic) return alert("Enter a Shorts topic.");

  const openings = {
    comedy: `HOOK: "Why does this always happen?!"\n\nSCENE 1: Set up a relatable situation involving ${topic}.\nDIALOGUE: Character 1 explains the situation confidently.\nSCENE 2: Character 2 misunderstands everything.\nDIALOGUE: Add a surprising or funny response.\nSCENE 3: Reveal an unexpected punchline.\nENDING: Finish with a funny reaction or twist.`,
    educational: `HOOK: "Here is something interesting about ${topic}."\n\nSCENE 1: Introduce the question.\nSCENE 2: Explain the first important fact.\nSCENE 3: Give a simple example.\nSCENE 4: Summarize the useful takeaway.\nENDING: Ask viewers what they want explained next.`,
    storytelling: `HOOK: "This started as a normal day..."\n\nSCENE 1: Introduce the main character and ${topic}.\nSCENE 2: Something unexpected happens.\nSCENE 3: Build suspense through a new discovery.\nSCENE 4: Reveal the outcome.\nENDING: Finish with a memorable twist.`,
    entertainment: `HOOK: "You need to see this!"\n\nSCENE 1: Introduce ${topic} visually.\nSCENE 2: Show the main entertaining moment.\nSCENE 3: Add a surprising development.\nSCENE 4: Deliver the main payoff.\nENDING: Ask viewers for their reaction.`
  };

  const script =
`YOUTUBE SHORTS SCRIPT
TOPIC: ${topic}
STYLE: ${style}
SUGGESTED LENGTH: 25–40 seconds

${openings[style]}

EDITING NOTES:
• Use captions for important dialogue.
• Keep scene changes clear and purposeful.
• Use suitable background audio.
• Make the opening understandable without a long introduction.

CALL TO ACTION:
"Follow for more videos!"`;

  render("shortResults", [script]);
}

function getCalendar() {
  try {
    return JSON.parse(localStorage.getItem("creatorPilotCalendar")) || [];
  } catch {
    return [];
  }
}

function saveCalendar(items) {
  localStorage.setItem("creatorPilotCalendar", JSON.stringify(items));
}

function showCalendar() {
  const box = document.getElementById("calendarResults");
  box.innerHTML = "";

  const items = getCalendar().sort((a, b) => a.date.localeCompare(b.date));

  if (!items.length) {
    box.textContent = "Your calendar is empty. Add a video to get started.";
    return;
  }

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "result-card";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const date = document.createElement("p");
    date.textContent = `Publishing date: ${item.date}`;

    const status = document.createElement("p");
    status.textContent = `Status: ${item.status}`;

    const remove = document.createElement("button");
    remove.className = "delete-btn";
    remove.textContent = "Remove";

    remove.onclick = () => {
      const updated = getCalendar();
      updated.splice(index, 1);
      saveCalendar(updated);
      showCalendar();
    };

    card.append(title, date, status, remove);
    box.appendChild(card);
  });
}

function addCalendarItem() {
  const title = value("calendarTitle");
  const date = value("calendarDate");

  if (!title || !date) return alert("Enter a title and date.");

  const items = getCalendar();
  items.push({ title, date, status: "Planned" });
  saveCalendar(items);

  document.getElementById("calendarTitle").value = "";
  document.getElementById("calendarDate").value = "";

  showCalendar();
}

function generateCalendar() {
  const ideas = [
    "Introduce your channel topic",
    "Share a beginner's tip",
    "Create a funny or relatable moment",
    "Answer a common viewer question",
    "Share an interesting fact",
    "Make an expectation versus reality video",
    "Create a short tutorial",
    "Explore a common mistake",
    "Share a mini-story",
    "Make a comparison video"
  ];

  const items = getCalendar();

  for (let i = 0; i < 30; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    items.push({
      title: ideas[i % ideas.length],
      date: date.toISOString().slice(0, 10),
      status: "Planned"
    });
  }

  saveCalendar(items);
  showCalendar();
}

showCalendar();
