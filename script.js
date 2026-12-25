
function value(id) {
  const element = document.getElementById(id);
  return element ? element.value.trim() : "";
}

function render(id, items) {
  const box = document.getElementById(id);
  if (!box) return;

  box.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "result-card";

    const heading = document.createElement("h3");
    heading.textContent = `Result ${index + 1}`;

    const content = document.createElement("p");
    content.textContent = item;
    content.style.whiteSpace = "pre-wrap";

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

// TOOL 1: VIDEO IDEAS

function generateIdeas() {
  const niche = value("ideaNiche");
  const format = value("ideaFormat");

  if (!niche) return alert("Enter a channel topic.");

  const ideas = [
    {
      title: "The Relatable Problem",
      concept: `Show a situation every ${niche} fan can recognize. Start with the problem, exaggerate it and finish with an unexpected reaction.`,
      hook: `If you know anything about ${niche}, you have experienced this!`,
      ending: "Ask viewers if this has happened to them."
    },
    {
      title: "Expectation vs Reality",
      concept: `Show what people expect from ${niche}, then contrast it with what actually happens.`,
      hook: `What people think ${niche} is like versus reality.`,
      ending: "Finish with the funniest contrast."
    },
    {
      title: "The Biggest Mistake",
      concept: `Show a common mistake connected to ${niche}. Demonstrate the wrong approach and a better alternative.`,
      hook: `Stop making this mistake with ${niche}!`,
      ending: "Give viewers one useful takeaway."
    },
    {
      title: "Three Different Types",
      concept: `Create three characters or examples representing different types of people interested in ${niche}.`,
      hook: `There are three types of people when it comes to ${niche}.`,
      ending: "Ask viewers which type they are."
    },
    {
      title: "The Unexpected Challenge",
      concept: `Create a simple challenge involving ${niche}. Set a clear goal, introduce a complication and reveal the result.`,
      hook: `Can this challenge actually be completed?`,
      ending: "Reveal the result."
    },
    {
      title: "A Surprising Discovery",
      concept: `Explore one surprising detail about ${niche}. Build curiosity before revealing the explanation.`,
      hook: `Most people overlook this about ${niche}.`,
      ending: "Leave viewers with a surprising takeaway."
    },
    {
      title: "The Beginner vs Expert",
      concept: `Show how a beginner and an experienced person approach the same situation involving ${niche}.`,
      hook: `Beginner versus expert: who does it better?`,
      ending: "Compare their results."
    },
    {
      title: "The Impossible Choice",
      concept: `Present two interesting choices related to ${niche}. Explain the consequences of each choice.`,
      hook: `You can only choose one. Which would it be?`,
      ending: "Ask viewers to choose in the comments."
    },
    {
      title: "The Mini Story",
      concept: `Create a short story about someone dealing with a situation involving ${niche}. Introduce a problem and resolve it with a twist.`,
      hook: `Everything was going normally until this happened...`,
      ending: "Finish with an unexpected reveal."
    },
    {
      title: "The Ultimate Test",
      concept: `Test an idea, method or assumption connected to ${niche}. Explain the test and reveal what happened.`,
      hook: `Does this really work? Let's find out.`,
      ending: "Show the result and invite viewers to share their opinions."
    }
  ];

  const results = ideas.map((idea, i) => {
    if (format === "shorts") {
      return `${i + 1}. ${idea.title}

CONCEPT:
${idea.concept}

HOOK:
${idea.hook}

SCENES:
1. Introduce the situation.
2. Show the main event.
3. Build interest with a complication.
4. Deliver the payoff.

ENDING:
${idea.ending}`;
    }

    return `${i + 1}. ${idea.title}

VIDEO CONCEPT:
${idea.concept}

INTRO:
${idea.hook}

VIDEO STRUCTURE:
1. Introduce the topic.
2. Explain the background.
3. Show three detailed examples.
4. Include an interesting complication.
5. Finish with the main takeaway.

ENDING:
${idea.ending}`;
  });

  render("ideaResults", results);
}

// TOOL 2: TITLE GENERATOR

function generateTitles() {
  const topic = value("titleTopic");

  if (!topic) return alert("Enter a video topic.");

  const titles = [
    `Nobody Talks About This Side of ${topic}`,
    `I Didn't Expect This to Happen With ${topic}`,
    `${topic}: What Everyone Gets Wrong`,
    `The Most Unexpected Thing About ${topic}`,
    `Why ${topic} Is More Interesting Than You Think`,
    `This Changed the Way I Look at ${topic}`,
    `${topic} Explained in a Way That Actually Makes Sense`,
    `The Reality of ${topic Nobody Shows You`,
    `What Happens When You Take ${topic} Too Far?`,
    `I Have One Question About ${topic}...`
  ];

  render("titleResults", titles);
}

// TOOL 3: DESCRIPTION BUILDER

function generateDescription() {
  const topic = value("descriptionTopic");
  const details = value("descriptionDetails");

  if (!topic) return alert("Enter a video topic.");

  const hashtag = topic
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map(word => "#" + word.replace(/[^a-zA-Z0-9]/g, ""))
    .join(" ");

  const description =
`Welcome back!

Today we're covering: ${topic}

${details || `This video explores ${topic} and shares the main moments, examples and takeaways.`}

WHAT TO EXPECT:
• An introduction to ${topic}
• The main moments and highlights
• Interesting examples
• A final takeaway

JOIN THE DISCUSSION:
What did you think of this video?
Share your opinion in the comments.

If you enjoyed the content:
• Like the video.
• Subscribe for more.
• Share it with someone who would enjoy it.

Thanks for watching!

${hashtag} #YouTube #CreatorPilot`;

  render("descriptionResults", [description]);
}

// TOOL 4: SHORTS SCRIPT PLANNER

function generateShort() {
  const topic = value("shortTopic");
  const style = value("shortStyle");

  if (!topic) return alert("Enter a Shorts topic.");

  const scripts = {
    comedy: `HOOK (0–3 seconds):
Character 1: "I have a brilliant idea about ${topic}!"

SCENE 1 (3–10 seconds):
Character 2: "Are you sure this is going to work?"
Character 1: "Trust me. I know exactly what I'm doing."

SCENE 2 (10–20 seconds):
Show Character 1 trying the idea.
Something unexpected goes wrong.

SCENE 3 (20–30 seconds):
Character 2: "You said you knew what you were doing!"
Character 1: "I never said it would work!"

ENDING:
Finish with a funny reaction or visual punchline.`,

    educational: `HOOK (0–3 seconds):
"Here are three things to understand about ${topic}."

SCENE 1 (3–10 seconds):
Introduce the first important point.

SCENE 2 (10–20 seconds):
Explain the second point with a simple example.

SCENE 3 (20–30 seconds):
Share the third point and explain why it matters.

ENDING:
Summarize the main lesson in one sentence.`,

    storytelling: `HOOK (0–3 seconds):
"It started with one simple decision about ${topic}..."

SCENE 1 (3–10 seconds):
Introduce the main character and situation.

SCENE 2 (10–20 seconds):
Something unexpected changes the situation.

SCENE 3 (20–30 seconds):
Reveal how the character responds.

ENDING:
Finish with a twist that connects to the opening.`,

    entertainment: `HOOK (0–3 seconds):
"You won't expect what happens next!"

SCENE 1 (3–10 seconds):
Introduce ${topic} with an interesting visual.

SCENE 2 (10–20 seconds):
Show the main event or entertaining moment.

SCENE 3 (20–30 seconds):
Introduce a surprising development.

ENDING:
Deliver the payoff and ask viewers for their reaction.`
  };

  const script =
`YOUTUBE SHORTS SCRIPT

TOPIC: ${topic}
STYLE: ${style}
TARGET LENGTH: 25–40 seconds

${scripts[style] || scripts.entertainment}

EDITING NOTES:
• Add readable captions.
• Keep each scene focused.
• Use clear audio.
• Avoid unnecessary introductions.

CALL TO ACTION:
"Follow for more videos!"`;

  render("shortResults", [script]);
}

// TOOL 5: CONTENT CALENDAR

function getCalendar() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("creatorPilotCalendar")
    );
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveCalendar(items) {
  try {
    localStorage.setItem(
      "creatorPilotCalendar",
      JSON.stringify(items)
    );
  } catch {
    alert("Could not save calendar on this device.");
  }
}

function showCalendar() {
  const box = document.getElementById("calendarResults");
  if (!box) return;

  box.innerHTML = "";

  const items = getCalendar().sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  if (!items.length) {
    box.textContent =
      "Your calendar is empty. Add a video to get started.";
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

  if (!title || !date) {
    return alert("Enter a title and date.");
  }

  const items = getCalendar();

  items.push({
    title,
    date,
    status: "Planned"
  });

  saveCalendar(items);

  document.getElementById("calendarTitle").value = "";
  document.getElementById("calendarDate").value = "";

  showCalendar();
}

function generateCalendar() {
  const ideas = [
    "Introduce your channel",
    "Share a useful tip",
    "Create a relatable video",
    "Answer a common question",
    "Share an interesting fact",
    "Expectation vs Reality",
    "Create a tutorial",
    "Explore a common mistake",
    "Make a mini story",
    "Create a comparison"
  ];

  const items = getCalendar();
  const existingDates = new Set(items.map(item => item.date));

  for (let i = 0; i < 30; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    const dateString = date.toISOString().slice(0, 10);

    if (!existingDates.has(dateString)) {
      items.push({
        title: ideas[i % ideas.length],
        date: dateString,
        status: "Planned"
      });
    }
  }

  saveCalendar(items);
  showCalendar();
}

showCalendar();
