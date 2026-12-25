// AI Prompt Generator — CodeWithSyed786
// Honest & simple: this builds prompts from templates, right in your browser.
// No AI API, no API key, no internet needed. Edit the templates below freely.

// One template per category. {goal}, {audience}, {tone}, {details} get filled in.
var TEMPLATES = {
  website: {
    role: "You are an expert web developer and UI designer.",
    task: "Create a plan and starter code for a website about: {goal}.",
    points: [
      "Use plain HTML, CSS and JavaScript (easy to understand and edit).",
      "Make it fully mobile-responsive and fast to load.",
      "Include: header, hero section, main sections, and a contact section.",
      "Use clean colours, readable text, and simple comments in the code.",
      "Explain each file briefly so a beginner can change it later."
    ]
  },
  marketing: {
    role: "You are a smart social media and marketing expert.",
    task: "Write marketing content to promote: {goal}.",
    points: [
      "Start with a strong hook in the first line.",
      "Focus on the customer's real problem and how this solves it.",
      "Keep it short, clear and honest — no fake claims.",
      "End with one simple call to action.",
      "Give 3 versions: a short post, a caption, and a 30-second video script."
    ]
  },
  study: {
    role: "You are a patient teacher who explains things simply.",
    task: "Teach me this topic step by step: {goal}.",
    points: [
      "Start from the basics, then go deeper slowly.",
      "Use real-life examples I can relate to.",
      "After each part, ask me one small question to check I understood.",
      "Give me a short summary and 5 practice questions at the end.",
      "If I make a mistake, correct me kindly and explain why."
    ]
  },
  business: {
    role: "You are an experienced business advisor for small businesses.",
    task: "Give me a practical plan for: {goal}.",
    points: [
      "Keep costs low and steps realistic for a small business.",
      "List the first 5 actions I should take this week.",
      "Mention common mistakes to avoid.",
      "Suggest simple ways to get more customers (online and offline).",
      "End with a simple checklist I can follow."
    ]
  },
  image: {
    role: "You are an expert at writing prompts for AI image generators.",
    task: "Write a detailed image prompt for: {goal}.",
    points: [
      "Describe the subject, setting, colours, lighting and mood.",
      "Mention the style (e.g. realistic photo, cartoon, cinematic).",
      "Add camera details like angle and close-up / wide shot.",
      "Keep it in one clear paragraph I can copy and paste.",
      "Also give one shorter version of the same prompt."
    ]
  }
};

// Build the final prompt text from the user's choices.
// This is a pure function (no DOM), so it is easy to test.
function buildPrompt(category, goal, audience, tone, details, language, format) {
  var t = TEMPLATES[category] || TEMPLATES.website;
  goal = (goal || "").trim() || "my idea";
  tone = (tone || "professional").trim();
  audience = (audience || "").trim();
  details = (details || "").trim();

  var lines = [];
  lines.push(t.role);
  lines.push("");
  lines.push("Task: " + t.task.replace("{goal}", goal));
  if (audience) lines.push("Audience: " + audience + ".");
  lines.push("Tone: " + tone + ".");
  lines.push("");
  lines.push("Please follow these points:");
  t.points.forEach(function (point, i) {
    lines.push((i + 1) + ". " + point);
  });
  if (details) {
    lines.push("");
    lines.push("Extra details: " + details);
  }
  lines.push("");
  lines.push("Answer language: " + (language || "English") + ".");
  if (format === "short") lines.push("Keep the answer short and simple, under 200 words.");
  else if (format === "checklist") lines.push("Give the answer as a step-by-step checklist I can tick off.");
  else lines.push("Give a detailed answer with clear headings.");
  lines.push("Keep the answer clear, practical and easy to follow.");
  return lines.join("\n");
}

// Allow a tiny Node test to import buildPrompt (ignored in the browser).
if (typeof module !== "undefined" && module.exports) {
  module.exports = { buildPrompt: buildPrompt, TEMPLATES: TEMPLATES };
}

// ---- Browser-only code below (buttons, copy, favourites) ----
if (typeof document !== "undefined") {
  var STORAGE_KEY = "promptGeneratorFavourites";
  var $ = function (id) { return document.getElementById(id); };

  function showMsg(text) { $("msg").textContent = text; }

  function loadFavourites() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveFavourites(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function renderFavourites() {
    var list = loadFavourites();
    var ul = $("favList");
    ul.innerHTML = "";
    $("favEmpty").style.display = list.length ? "none" : "block";
    list.forEach(function (text, index) {
      var li = document.createElement("li");
      var pre = document.createElement("pre");
      pre.textContent = text; // textContent = safe, no HTML injection
      var row = document.createElement("div");
      row.className = "row";
      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.textContent = "📋 Copy";
      copyBtn.onclick = function () { copyText(text); };
      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.textContent = "🗑 Delete";
      delBtn.onclick = function () {
        var items = loadFavourites();
        items.splice(index, 1);
        saveFavourites(items);
        renderFavourites();
        showMsg("Favourite deleted.");
      };
      row.appendChild(copyBtn);
      row.appendChild(delBtn);
      li.appendChild(pre);
      li.appendChild(row);
      ul.appendChild(li);
    });
  }

  function copyText(text) {
    if (!text) { showMsg("Generate a prompt first 🙂"); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showMsg("✅ Prompt copied! Paste it into any AI tool."); },
        function () { fallbackCopy(text); }
      );
    } else { fallbackCopy(text); }
  }
  function fallbackCopy(text) {
    var box = $("output");
    box.value = text;
    box.select();
    try { document.execCommand("copy"); showMsg("✅ Prompt copied!"); }
    catch (e) { showMsg("Copy failed — please select the text and copy manually."); }
  }

  $("generateBtn").addEventListener("click", function () {
    if (!$("goal").value.trim()) {
      showMsg("Please write your goal first 🙂");
      $("goal").focus();
      return;
    }
    $("output").value = buildPrompt(
      $("category").value, $("goal").value, $("audience").value,
      $("tone").value, $("details").value,
      $("language").value, $("format").value
    );
    updateCount();
    showMsg("✅ Prompt ready! Copy it or save it as a favourite.");
  });

  $("copyBtn").addEventListener("click", function () {
    copyText($("output").value.trim());
  });

  $("saveBtn").addEventListener("click", function () {
    var text = $("output").value.trim();
    if (!text) { showMsg("Generate a prompt first 🙂"); return; }
    var list = loadFavourites();
    if (list.indexOf(text) !== -1) { showMsg("Already saved in favourites ⭐"); return; }
    list.unshift(text);
    saveFavourites(list.slice(0, 30)); // keep the newest 30
    renderFavourites();
    showMsg("⭐ Saved to favourites!");
  });

  function updateCount() {
    var text = $("output").value.trim();
    $("count").textContent = text
      ? text.length + " characters · " + text.split(/\\s+/).length + " words"
      : "";
  }
  $("output").addEventListener("input", updateCount);

  $("downloadBtn").addEventListener("click", function () {
    var text = $("output").value.trim();
    if (!text) { showMsg("Generate a prompt first 🙂"); return; }
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = "my-prompt.txt";
    a.click();
    URL.revokeObjectURL(a.href);
    showMsg("⬇ Downloaded my-prompt.txt");
  });

  $("clearBtn").addEventListener("click", function () {
    ["goal", "audience", "details", "output"].forEach(function (id) { $(id).value = ""; });
    updateCount();
    showMsg("Cleared. Start again 🙂");
    $("goal").focus();
  });

  document.querySelectorAll("#examples .chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      $("category").value = chip.getAttribute("data-cat");
      $("goal").value = chip.getAttribute("data-goal");
      $("generateBtn").click();
    });
  });

  renderFavourites();
}
