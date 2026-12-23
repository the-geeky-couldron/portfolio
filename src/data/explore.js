// Facts, figures and code on these pages come from each public repository.
export const explore = {
  yobitsugi: {
    scene: "mend",
    colors: ["#e9c46a", "#7fd1b9", "#ffffff"],
    line: "A security review your AI assistant can run, fix and prove.",
    intro: "Yobitsugi is a Japanese way of repairing pottery with a piece from another vessel. This tool does that for code: established scanners find the breaks, your assistant proposes each repair, and a second scan proves it held.",
    demo: { kind: "scan", title: "Scan it, fix it, scan again", text: "Real yobitsugi output from a small, deliberately unsafe Python app: scanned, repaired, then scanned again." },
    wide: { img: ["yobitsugi-report", 1500, 1322, "The first page of a yobitsugi report, listing a shell injection risk and a weak password hash with the lines of code and how to fix them"], title: "A report you can hand over", text: "Every finding ends with exactly one outcome. The report comes as Markdown, a single HTML file, JSON, or SARIF for GitHub code scanning." },
    steps: [
      ["Seven assistants", "It installs into Claude Code, Codex, Cursor, Gemini CLI, Aider, OpenCode and GitHub Copilot CLI."],
      ["It never edits your code", "The command only scans and keeps records. Your assistant makes each edit, after you approve it."],
      ["Silence is not a pass", "A scanner that failed or is missing gets listed as such. It is never counted as clean."],
      ["Works in CI", "A GitHub Action can fail a build on high-severity findings and fill the Security tab."],
    ],
    code: {
      title: "A fix has to be proven", file: "yobitsugi/core/fixes.py",
      lines: `if missing:
    return (
        "unverified",
        f"No longer reported, but {', '.join(missing)} did not complete in scan {latest}.",
    )
return "fixed", f"Not detected in scan {latest}."`,
      marks: [["Unverified", 0, 4, "If the scanner that found a problem didn't finish this time, its silence proves nothing."], ["Fixed", 5, 5, "Only a complete re-scan that no longer finds the problem counts as a fix."]],
    },
  },
  "ats-resume": {
    scene: "resume",
    colors: ["#5fe08a", "#ffd84d", "#ffffff"],
    line: "Find out what a hiring system sees in your résumé.",
    intro: "ATS Shield AI is a workspace for one job application at a time. It reads your résumé, compares it with the job description, points at the exact lines to improve, and drafts the cover letter and interview notes.",
    viewer: {
      title: "Inside the app", note: "Screens from the app running with its built-in sample résumé.", kind: "mixed",
      items: [
        ["Dashboard", "ats-dashboard", "The dashboard with a sample résumé loaded, showing its roles and skills", 1600, 835],
        ["Résumé", "ats-builder", "The single-column résumé the builder produces, ready to export as a PDF", 1600, 942],
        ["Scorer", "ats-scorer", "The scorer, where you paste a job description and check the match", 1600, 1690],
      ],
    },
    steps: [
      ["Your choice of model", "Use an OpenAI, Anthropic, Gemini or OpenRouter key, or run a model on your own machine with Ollama."],
      ["Rewrites in place", "Suggestions are highlighted on the résumé itself. Click one to read why, then apply it."],
      ["Any résumé file", "Upload a PDF, Word or text file and the editor fills itself in."],
      ["Built for the interview too", "It drafts cover letters, likely questions and STAR story prompts for the chosen job."],
    ],
    code: {
      title: "Three steps, in order", file: "backend/app/agents.py",
      lines: `workflow = StateGraph(ATSGraphState)
workflow.add_node("audit", audit_resume_node)
workflow.add_node("generate_highlights", generate_highlights_node)
workflow.add_node("tailor", finalize_tailoring_node)

workflow.set_entry_point("audit")
workflow.add_edge("audit", "generate_highlights")
workflow.add_edge("generate_highlights", "tailor")
workflow.add_edge("tailor", END)`,
      marks: [["Audit", 1, 1, "Scores the résumé against the job description, section by section."], ["Highlight", 2, 2, "Picks out the lines worth changing and writes a replacement for each."], ["Tailor", 3, 3, "Pulls the findings together into advice for this job."], ["Order", 5, 8, "LangGraph runs the steps in sequence, each building on the last."]],
    },
  },
  "contextual-rag": {
    scene: "fusion",
    colors: ["#8fb0ff", "#ffd166", "#ffffff"],
    line: "Two searches, one ranking, and an answer that shows its sources.",
    intro: "A chatbot for your own documents that runs on your own hardware. It searches by meaning and by exact words at the same time, merges the two rankings, and answers with citations.",
    demo: { kind: "fusion", title: "See two rankings become one", text: "Move one passage up and down in each search and watch where it lands. The scores use the same formula and settings as the project." },
    steps: [
      ["Passages keep their context", "Before a passage is stored, a model writes a short note on where it sits in the document."],
      ["Reads pictures too", "Text inside images is read with OCR, including images embedded in Word files."],
      ["Follow-up questions work", "Earlier turns of the conversation shape the next search."],
      ["No stale answers", "When a document changes, its old passages are replaced instead of piling up."],
    ],
    code: {
      title: "How the rankings merge", file: "src/contextual_rag/retrieval/hybrid.py",
      lines: `for ranked_list in ranked_lists:
    for rank, hit in enumerate(ranked_list, start=1):
        chunk_id = hit.chunk.chunk_id
        scores[chunk_id] = scores.get(chunk_id, 0.0) + 1.0 / (
            self._settings.rrf_constant + rank
        )
        hits_by_id.setdefault(chunk_id, hit)
        channel_counts[chunk_id] = channel_counts.get(chunk_id, 0) + 1`,
      marks: [["Both lists", 0, 1, "It walks through the search by meaning, then the search by exact words."], ["Score", 3, 5, "A higher place earns more. Only the position counts, so two very different scoring systems can be compared fairly."], ["Agreement", 7, 7, "Counts how many searches found the passage. Being found by both earns a bonus."]],
    },
  },
  "firetv-helper": {
    scene: "tv",
    colors: ["#ff9a5c", "#ffd9a0", "#ffffff"],
    line: "Give a Fire TV Stick back its home screen.",
    intro: "A script and a small Android app that turn a Fire TV Stick into a calm, uncluttered TV box. The script switches off ad, tracking and shopping packages over ADB. The app sends the Home button to the launcher you chose.",
    demo: { kind: "packages", title: "Switch off what you never asked for", text: "Each dot is one package named in the script. Turn the groups off to see what goes and what stays." },
    steps: [
      ["Finds the device itself", "It detects a connected stick over USB or the network, so there is no address to type in."],
      ["No root needed", "It works through standard ADB commands, and does a little more if root is available."],
      ["The essentials stay", "The remote, keyboard, Alexa and settings are kept working on purpose."],
      ["Quieter network", "Private DNS filters many ad and tracking addresses for every app on the stick."],
    ],
    code: {
      title: "Taking back the Home button", file: "HomeRedirectService.java",
      lines: `if (event.getKeyCode() != KeyEvent.KEYCODE_HOME) {
    return super.onKeyEvent(event);
}

if (event.getAction() == KeyEvent.ACTION_DOWN) {
    scheduleProjectivyLaunches();
}
return true;`,
      marks: [["Ignore the rest", 0, 2, "Every other button on the remote works as usual."], ["Home pressed", 4, 6, "It opens your launcher at once, then tries again after 300 and 900 milliseconds in case Amazon's screen gets in first."], ["Handled", 7, 7, "The stick is told the press has been dealt with, so its own home screen isn't opened."]],
    },
  },
  "llama2-chatbot": {
    scene: "chat",
    colors: ["#e0b48a", "#fff0d9", "#ffffff"],
    line: "A chat with Llama 2 that never leaves your computer.",
    intro: "A small experiment in running a language model locally. You type a question in the terminal, Llama 2 answers through Ollama, and the words appear as they are written. No account and no cloud.",
    note: "This is an early prototype. The terminal chat is written, and the Streamlit page in the repository is still a placeholder.",
    code: {
      title: "The whole idea in a few lines", file: "server/backend/services/llama_model.py",
      lines: `model = os.getenv("OLLAMA_MODEL")

question = input("Enter question: ")
stream = ollama.chat(
    model=model,
    messages=[{'role': 'user', 'content': question}],
    stream=True,
)
for chunk in stream:
    print(chunk['message']['content'], end='', flush=True)`,
      marks: [["Pick a model", 0, 0, "The model's name comes from a settings file, so another one can be swapped in."], ["Ask", 2, 7, "The question goes to Ollama, which runs the model on the same machine."], ["Stream", 8, 9, "Each piece of the reply is printed the moment it arrives, so you aren't left waiting."]],
    },
    steps: [
      ["What it shows", "How little it takes to load, call and stream a local model, with nothing else in the way."],
      ["The bigger version", "The hybrid contextual RAG chatbot runs on local models too, and adds document search and citations.", "contextual-rag"],
    ],
  },
  "hand-gestures": {
    scene: "pinch",
    colors: ["#5cc8f2", "#ff8fa3", "#ffffff"],
    line: "Turn the volume up without touching anything.",
    intro: "Hold a hand up to the webcam and pinch. The gap between your thumb and index finger becomes the volume of your computer.",
    demo: { kind: "pinch", title: "Try the pinch", text: "Drag either fingertip, or use the slider. It uses the same mapping as the project: 25 pixels apart is silent and 180 is full volume." },
    steps: [
      ["21 points on a hand", "MediaPipe finds the hand's joints in each video frame. Point 4 is the thumb tip and point 8 is the index fingertip."],
      ["Real system volume", "It changes the actual Windows volume through pycaw, not just the volume of one app."],
    ],
    code: {
      title: "From fingers to volume", file: "VolumeHandControl.py",
      lines: `x1, y1 = lmList[4][1], lmList[4][2]
x2, y2 = lmList[8][1], lmList[8][2]

length = math.hypot(x2-x1,y2-y1)

vol = numpy.interp(length,[25,180],[minVol,maxVol])
volume.SetMasterVolumeLevel(vol, None)`,
      marks: [["Find the tips", 0, 1, "Landmark 4 is the thumb tip and landmark 8 is the index fingertip."], ["Measure", 3, 3, "The straight-line distance between them, in pixels."], ["Set", 5, 6, "That distance is stretched across the sound card's own range, then applied."]],
    },
  },
  "heart-disease": {
    scene: "pulse",
    colors: ["#ff6f91", "#ffc2cf", "#ffffff"],
    line: "Seven models, one question: is heart disease present?",
    intro: "My third-semester machine learning project. It explores a public set of 1,025 patient records with 13 measurements each, then trains seven models to tell who has heart disease.",
    demo: { kind: "models", title: "Compare the models", text: "Results from the notebook, on the 30% of records held back for testing." },
    note: "This is a study project, not a medical tool. This public dataset is known to contain repeated records, so the highest scores are likely to flatter the models.",
    steps: [
      ["Look before modelling", "Charts of age, blood pressure, cholesterol and heart rate came first, along with a check for outliers."],
      ["More than accuracy", "Recall matters most here, because it shows how many people with the disease a model actually finds."],
    ],
    code: {
      title: "A fair comparison", file: "heart-disease-prediction-workbench.ipynb",
      lines: `for model in models:
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    print(type(model).__name__)
    print('Accuracy:', accuracy_score(y_test, y_pred))
    print('Precision:', precision_score(y_test, y_pred))
    print('Recall:', recall_score(y_test, y_pred))`,
      marks: [["Same training data", 0, 1, "Every model learns from the same 70% of records."], ["Same test", 2, 2, "Each is then tested on records it was not trained on."], ["Same measures", 4, 6, "Accuracy, precision and recall are printed side by side."]],
    },
  },
  "scratch-classifier": {
    scene: "cat",
    colors: ["#ffb199", "#ffe08a", "#ffffff"],
    line: "Teaching a computer what a cat looks like, with nothing but NumPy.",
    intro: "An exercise from my deep learning course. A single artificial neuron looks at a tiny 64 by 64 photo and decides whether it shows a cat. There is no machine learning library, just the maths.",
    demo: { kind: "learning", title: "Watch it learn", text: "This is the notebook's own training, run again and paused along the way. Each square shows how much every pixel counts towards “cat”." },
    steps: [
      ["209 photos to learn from", "Each one becomes 12,288 numbers: red, green and blue for every pixel."],
      ["The useful lesson", "It gets 99% of its training photos right but only 70% of new ones. That gap is overfitting, and it is why bigger ideas such as convolutional networks exist."],
    ],
  },
  "global-terrorism": {
    scene: "regions",
    colors: ["#a9bed6", "#f3d9a4", "#ffffff"],
    line: "What 181,691 records say about where attacks happen.",
    intro: "An exploratory study of the Global Terrorism Database, an open research dataset. It cleans 135 columns down to the useful ones and looks at how recorded attacks vary by region, country and year.",
    demo: { kind: "regions", title: "Recorded attacks by place", text: "Counts from the notebook. They show how many attacks were recorded, not how dangerous a place is today." },
    steps: [
      ["Most columns were nearly empty", "Of 135 columns, many were more than half blank, so the analysis keeps only the fields that can be relied on."],
      ["A sharp peak", "2014 has the most recorded attacks of any year in the data, at 16,903."],
    ],
    code: {
      title: "Every region, every year", file: "worsheet.ipynb",
      lines: `terror_region=pd.crosstab(data.Year,data.Region)
terror_region.plot(color=sns.color_palette('Set2',12))`,
      marks: [["Count", 0, 0, "One table with a row for each year and a column for each region."], ["Draw", 1, 1, "One line per region, so rises and falls can be compared."]],
    },
  },
  "discussion-forum": {
    scene: "thread",
    colors: ["#7fe0c0", "#ffe08a", "#ffffff"],
    line: "A forum in the terminal, where your role decides what you can do.",
    intro: "A guided Java project from when I was learning object-oriented design. People sign in, ask questions, reply and upvote, and admins and moderators get extra powers.",
    demo: { kind: "roles", title: "Who can delete a question?", text: "Choose who is signed in and who wrote the question. The answer follows the rules in the code." },
    steps: [
      ["Small, separate parts", "Users, questions, replies and upvotes each have their own class, and a service that looks after them."],
      ["Accounts by invitation", "Only an admin can create new users, and chooses their role."],
      ["Lives in memory", "There is no database, so everything resets when the program closes."],
    ],
  },
};
