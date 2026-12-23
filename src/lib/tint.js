// Colour worlds. The particle field and page transitions both read these.
export const worlds = {
  home: ["#ff4358", "#35d6b4", "#ff8d55", "#ffc23d", "#ffffff"],
  waypoint: ["#ff4358", "#ff4358", "#35e0ea", "#ff8f9b", "#ffffff"],
  stow: ["#35d6b4", "#5fe3c4", "#1fa88b", "#ffb347", "#ffffff"],
  signalbound: ["#ff8d55", "#ff6d2e", "#ffd0a8", "#ff8d55", "#ffffff"],
  wallmuse: ["#ffc23d", "#ffc23d", "#ff6f59", "#ffe2a0", "#ffffff"],
};
export const wipe = { waypoint: "#d8203a", stow: "#0f5a4e", signalbound: "#9c3f1b", wallmuse: "#f6b530" };
export const worldOf = (path) => path.split("/")[1] in wipe ? path.split("/")[1] : "home";
