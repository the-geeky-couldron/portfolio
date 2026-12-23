// Colour worlds. The particle field and page transitions both read these.
export const worlds = {
  home: ["#ff4358", "#35d6b4", "#ff8d55", "#ffc23d", "#ffffff"],
  waypoint: ["#ff4358", "#ff4358", "#35e0ea", "#ff8f9b", "#ffffff"],
  stow: ["#35d6b4", "#5fe3c4", "#1fa88b", "#ffb347", "#ffffff"],
  signalbound: ["#ff8d55", "#ff6d2e", "#ffd0a8", "#ff8d55", "#ffffff"],
  wallmuse: ["#ffc23d", "#ffc23d", "#ff6f59", "#ffe2a0", "#ffffff"],
  searchiq: ["#5b9dff", "#5b9dff", "#7fe3ff", "#a9c9ff", "#ffffff"],
  "product-tagging": ["#ff7fb0", "#ff7fb0", "#ffd166", "#ffb3cf", "#ffffff"],
  "topic-classifier": ["#a6d65c", "#a6d65c", "#ffd166", "#cfe8a3", "#ffffff"],
  "data-pipelines": ["#4fd8e8", "#4fd8e8", "#ff6b5e", "#a4ecf4", "#ffffff"],
  "yobitsugi": ["#e9c46a", "#e9c46a", "#7fd1b9", "#f5e0a8", "#ffffff"],
  "ats-resume": ["#5fe08a", "#5fe08a", "#ffd84d", "#a8f0c0", "#ffffff"],
  "contextual-rag": ["#8fb0ff", "#8fb0ff", "#ffd166", "#c4d5ff", "#ffffff"],
  "firetv-helper": ["#ff9a5c", "#ff9a5c", "#ffd9a0", "#ff7a3c", "#ffffff"],
  "llama2-chatbot": ["#e0b48a", "#e0b48a", "#fff0d9", "#c99566", "#ffffff"],
  "hand-gestures": ["#5cc8f2", "#5cc8f2", "#ff8fa3", "#a8e2fa", "#ffffff"],
  "heart-disease": ["#ff6f91", "#ff6f91", "#ffc2cf", "#ff9db3", "#ffffff"],
  "scratch-classifier": ["#ffb199", "#ffb199", "#ffe08a", "#ffd2c4", "#ffffff"],
  "global-terrorism": ["#a9bed6", "#a9bed6", "#f3d9a4", "#d2deea", "#ffffff"],
  "discussion-forum": ["#7fe0c0", "#7fe0c0", "#ffe08a", "#b8f0dd", "#ffffff"],
};
export const wipe = { waypoint: "#d8203a", stow: "#0f5a4e", signalbound: "#9c3f1b", wallmuse: "#f6b530", searchiq: "#1f52b5", "product-tagging": "#a82a60", "topic-classifier": "#44661a", "data-pipelines": "#0b6475", "yobitsugi": "#7a5a00", "ats-resume": "#15703a", "contextual-rag": "#3040a8", "firetv-helper": "#bd3f0c", "llama2-chatbot": "#6b4a2f", "hand-gestures": "#00698f", "heart-disease": "#8f1d3f", "scratch-classifier": "#ffb199", "global-terrorism": "#435468", "discussion-forum": "#9edbc4" };
export const worldOf = (path) => path.split("/").find((part) => part in wipe) ?? "home";
