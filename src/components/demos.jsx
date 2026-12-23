import { useRef, useState } from "react";
import { Check, X } from "lucide-react";
import HundredDots from "./HundredDots.jsx";

const Choices = ({ label, items, value, onPick }) => (
  <div className="choices" role="group" aria-label={label}>
    {items.map(([key, name]) => <button key={key} type="button" aria-pressed={value === key} onClick={() => onPick(key)}>{name}</button>)}
  </div>
);

// Output of `yobitsugi scan --only bandit pip-audit`, before and after repairs.
const before = {
  code: `def thumbnail(path):
    return subprocess.call("convert " + path + " thumb.png", shell=True)

def load_settings(text):
    return yaml.load(text)

def token(password):
    return hashlib.md5(password.encode()).hexdigest()

# requirements.txt
jinja2==2.10
pyyaml==5.3`.split("\n"),
  bad: [1, 4, 7, 10, 11],
  summary: "12 findings: 10 high, 1 medium, 1 low",
  list: [["High", "A file name could run any command", "app.py"], ["High", "MD5 is too weak for passwords", "app.py"], ["High", "Known holes in jinja2 2.10, reported 6 times", "requirements.txt"], ["High", "Known holes in pyyaml 5.3, reported twice", "requirements.txt"], ["Medium", "Loading settings could run code", "app.py"], ["Low", "Uses the subprocess module", "app.py"]],
};
const after = {
  code: `def thumbnail(path):
    return subprocess.call(["convert", path, "thumb.png"])

def load_settings(text):
    return yaml.safe_load(text)

def token(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1).hex()

# requirements.txt
jinja2==3.1.6
pyyaml==6.0.2`.split("\n"),
  bad: [1],
  summary: "11 fixed and verified, 1 still open, 2 new",
  list: [["Fixed", "Every high and medium finding", "both files"], ["Low", "Still open: uses the subprocess module", "app.py"], ["Low", "New: check what is passed to the command", "app.py"], ["Low", "New: the program is started without its full path", "app.py"]],
};
function Scan() {
  const [step, setStep] = useState("before");
  const run = step === "before" ? before : after;
  return (
    <div className="demo-split">
      <div>
        <Choices label="Which scan" items={[["before", "First scan"], ["after", "After the fixes"]]} value={step} onPick={setStep} />
        <figure className="code"><figcaption>app.py and requirements.txt</figcaption>
          <pre><code>{run.code.map((l, i) => <span key={step + i} className={run.bad.includes(i) ? (step === "before" ? "flag" : "flag-low") : ""}>{l || " "}</span>)}</code></pre>
        </figure>
      </div>
      <div className="findings" key={step}>
        <p className="demo-big" role="status">{run.summary}</p>
        <ul>{run.list.map(([level, text, file], i) => <li key={text} style={{ "--i": i }}><b className={`level level-${level.toLowerCase()}`}>{level}</b><span>{text}</span><small>{file}</small></li>)}</ul>
      </div>
    </div>
  );
}

const MISSING = 9;
const others = { meaning: ["Shipping times", "Returns form", "Gift cards", "Store hours", "Warranty", "Careers", "Press"], words: ["Refund FAQ", "Order tracking", "Invoices", "Warranty", "Payment methods", "Newsletter", "Privacy"] };
const place = (list, rank) => { const l = [...list]; if (rank < MISSING) l.splice(rank - 1, 0, "Refund policy"); return l; };
function Fusion() {
  const [meaning, setMeaning] = useState(3);
  const [words, setWords] = useState(4);
  const lists = [place(others.meaning, meaning), place(others.words, words)];
  const scores = {};
  lists.forEach((l) => l.forEach((name, i) => { const s = (scores[name] ??= { name, score: 0, n: 0 }); s.score += 1 / (60 + i + 1); s.n++; }));
  const ranked = Object.values(scores).map((s) => ({ ...s, score: s.score + 0.05 * (s.n - 1) })).sort((a, b) => b.score - a.score);
  const spot = ranked.findIndex((r) => r.name === "Refund policy") + 1;
  const slider = (label, value, set) => (
    <label>{label}<input type="range" min="1" max={MISSING} value={value} onChange={(e) => set(Number(e.target.value))} aria-valuetext={value === MISSING ? "not found" : `place ${value}`} /><output>{value === MISSING ? "Not found" : `Place ${value}`}</output></label>
  );
  return (
    <>
      <div className="demo-sliders">{slider("By meaning", meaning, setMeaning)}{slider("By exact words", words, setWords)}</div>
      <p className="demo-big" role="status">{!spot ? "“Refund policy” was found by neither search, so it can't be used." : `“Refund policy” lands in place ${spot}${ranked[spot - 1].n > 1 ? ", because both searches found it." : ", because only one search found it."}`}</p>
      <div className="results fusion">
        {[["By meaning", lists[0]], ["By exact words", lists[1]], ["Merged", ranked.slice(0, 8).map((r) => r.name)]].map(([title, list], n) => (
          <div key={title}><h3>{title}</h3><ol>{list.slice(0, 8).map((name) => <li key={name} className={name === "Refund policy" ? "picked" : ""}><span>{name}</span>{n === 2 && <small>{scores[name].n > 1 ? "both" : ""} {ranked.find((r) => r.name === name).score.toFixed(4)}</small>}</li>)}</ol></div>
        ))}
      </div>
      <p className="muted">The page names are made up for this demo.</p>
    </>
  );
}

const groups = [["apps", "Apps and extras", 44], ["ads", "Ads and tracking", 24], ["android", "Unused Android parts", 22], ["updates", "Automatic updates", 8], ["google", "Google services", 4]];
const KEPT = 38;
function Packages() {
  const [off, setOff] = useState(["ads"]);
  const gone = groups.filter(([id]) => off.includes(id)).reduce((sum, g) => sum + g[2], 0);
  const dots = groups.flatMap(([id, , n]) => Array.from({ length: n }, () => id)).concat(Array(KEPT).fill("kept"));
  return (
    <div className="demo-split">
      <div>
        <ul className="switches">
          {groups.map(([id, name, n]) => (
            <li key={id}><label><input type="checkbox" role="switch" checked={!off.includes(id)} onChange={() => setOff((o) => o.includes(id) ? o.filter((x) => x !== id) : [...o, id])} /><span>{name}</span><small>{n}</small></label></li>
          ))}
          <li><label><input type="checkbox" role="switch" checked disabled /><span>Remote, keyboard, Alexa</span><small>{KEPT}</small></label></li>
        </ul>
      </div>
      <div>
        <p className="demo-big" role="status">{gone} packages off, {dots.length - gone} on</p>
        <div className="package-dots" aria-hidden="true">{dots.map((id, i) => <i key={i} className={id === "kept" ? "kept" : off.includes(id) ? "off" : ""} style={{ "--i": i % 14 }} />)}</div>
        <p className="muted">Yellow dots are the ones the script protects.</p>
      </div>
    </div>
  );
}

const W = 640, H = 400;
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
function Pinch() {
  const svg = useRef(null);
  const held = useRef(null);
  const [tips, setTips] = useState([{ x: 250, y: 250 }, { x: 330, y: 170 }]);
  const [a, b] = tips;
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const percent = Math.round(clamp((length - 25) / 155, 0, 1) * 100);
  const move = (e) => {
    if (held.current === null) return;
    const box = svg.current.getBoundingClientRect();
    const p = { x: clamp(((e.clientX - box.left) / box.width) * W, 130, W - 20), y: clamp(((e.clientY - box.top) / box.height) * H, 20, H - 20) };
    setTips((t) => t.map((old, i) => (i === held.current ? p : old)));
  };
  const spread = (value) => {
    const gap = 25 + (value / 100) * 155, cx = 370, cy = 200, k = Math.SQRT1_2 / 2;
    setTips([{ x: cx - gap * k, y: cy + gap * k }, { x: cx + gap * k, y: cy - gap * k }]);
  };
  const steps = Math.max(2, Math.round(length / 14));
  return (
    <div className="pinch">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Thumb and index finger ${Math.round(length)} pixels apart, volume ${percent}%`} onPointerMove={move} onPointerUp={() => { held.current = null; }} onPointerCancel={() => { held.current = null; }}>
        {Array.from({ length: 20 }, (_, i) => <g key={i} className={(19 - i) * 5 < percent ? "level-on" : "level-off"}>{[0, 1, 2].map((c) => <circle key={c} cx={44 + c * 16} cy={48 + i * 16} r="5.5" />)}</g>)}
        {Array.from({ length: steps - 1 }, (_, i) => <circle key={i} className="gap" cx={a.x + ((b.x - a.x) * (i + 1)) / steps} cy={a.y + ((b.y - a.y) * (i + 1)) / steps} r="3" />)}
        {tips.map((p, i) => (
          <g key={i} className={`tip tip-${i}`} transform={`translate(${p.x} ${p.y})`} onPointerDown={(e) => { held.current = i; svg.current.setPointerCapture(e.pointerId); }}>
            <circle r="34" className="grab" /><circle r="15" /><text y={i ? -26 : 38} textAnchor="middle">{i ? "Index finger" : "Thumb"}</text>
          </g>
        ))}
      </svg>
      <div className="demo-sliders"><label>Volume<input type="range" min="0" max="100" value={percent} onChange={(e) => spread(Number(e.target.value))} /><output>{percent}%</output></label></div>
      <p className="muted">{Math.round(length)} pixels apart. This demo doesn't use your camera or change your volume.</p>
    </div>
  );
}

const models = [["Random forest", 98.1, 100, 96.0], ["Decision tree", 97.1, 100, 94.0], ["Gradient boosting", 95.1, 94.7, 95.3], ["Support vector machine", 86.0, 80.8, 93.3], ["Nearest neighbours", 81.8, 78.5, 85.9], ["Naive Bayes", 81.5, 76.4, 89.3], ["Logistic regression", 80.5, 76.3, 86.6]];
const measures = [["1", "Accuracy", "How often the model was right overall."], ["2", "Precision", "When it said heart disease, how often that was true."], ["3", "Recall", "Of the people with heart disease, how many it found."]];
function Models({ color }) {
  const [by, setBy] = useState("1");
  const list = [...models].sort((a, b) => b[by] - a[by]);
  return (
    <>
      <Choices label="Measure" items={measures} value={by} onPick={setBy} />
      <p className="lead" role="status">{measures[by - 1][2]}</p>
      <ol className="dot-bars">{list.map((m) => <DotBar key={m[0]} name={m[0]} value={`${m[by].toFixed(0)}%`} lit={Math.round(m[by] / 2)} total={50} color={color} />)}</ol>
      <p className="muted">Each dot in a row is two percent.</p>
    </>
  );
}

const DotBar = ({ name, value, lit, total, color }) => (
  <li><span>{name}</span><i aria-hidden="true" style={{ "--ink": color }}>{Array.from({ length: total }, (_, n) => <b key={n} className={n < lit ? "lit" : ""} style={{ "--i": n }} />)}</i><strong>{value}</strong></li>
);

const places = {
  regions: [["Middle East and North Africa", 50474], ["South Asia", 44974], ["South America", 18978], ["Sub-Saharan Africa", 17550], ["Western Europe", 16639], ["Southeast Asia", 12485], ["Central America and Caribbean", 10344], ["Eastern Europe", 5144], ["North America", 3456], ["East Asia", 802], ["Central Asia", 563], ["Australasia and Oceania", 282]],
  countries: [["Iraq", 24636], ["Pakistan", 14368], ["Afghanistan", 12731], ["India", 11960], ["Colombia", 8306]],
};
function Regions({ color }) {
  const [by, setBy] = useState("regions");
  const list = places[by], top = list[0][1];
  return (
    <>
      <Choices label="Group by" items={[["regions", "Regions"], ["countries", "Top five countries"]]} value={by} onPick={setBy} />
      <ol className="dot-bars">{list.map(([name, n]) => <DotBar key={name} name={name} value={n.toLocaleString("en")} lit={Math.max(1, Math.round((n / top) * 50))} total={50} color={color} />)}</ol>
      <p className="muted">Each dot is about {Number((top / 50).toPrecision(2)).toLocaleString("en")} recorded attacks.</p>
    </>
  );
}

const stages = [["100", "100 steps", 0.585], ["500", "500 steps", 0.303], ["1000", "1,000 steps", 0.215], ["2000", "2,000 steps", null]];
function Learning({ color }) {
  const [at, setAt] = useState("100");
  const cost = stages.find(([k]) => k === at)[2];
  return (
    <div className="demo-split learning">
      <div>
        <Choices label="Training steps" items={stages} value={at} onPick={setAt} />
        <img src={`${import.meta.env.BASE_URL}projects/cat-weights-${at}.webp`} width="256" height="256" alt={`What the model had learned after ${at} steps, as coloured pixels`} />
        <p className="muted" role="status">{cost ? `The error has fallen from 0.693 at the start to ${cost}.` : "Training is finished. Faint shapes are all it has to go on."}</p>
      </div>
      <div className="learned">
        <HundredDots lit={70} color={color} />
        <p><strong>70%</strong> of 50 photos it had never seen were judged correctly.</p>
      </div>
    </div>
  );
}

const roles = [["ADMIN", "Admin"], ["MODERATOR", "Moderator"], ["USER", "Member"]];
function Roles() {
  const [who, setWho] = useState("MODERATOR");
  const [author, setAuthor] = useState("USER");
  const authors = [["self", "Themselves"], ...roles.map(([k, n]) => [k, `Another ${n.toLowerCase()}`])];
  const wrote = author === "self" ? who : author;
  const allowed = who === "ADMIN" || (who === "MODERATOR" ? wrote === "USER" : author === "self");
  const why = who === "ADMIN" ? "Admins can delete any question." : who === "MODERATOR" ? (allowed ? "Moderators can delete questions from members." : author === "self" ? "The code only checks for members' questions, so moderators can't delete their own. It's a gap in the original rules." : "Moderators can't delete questions from admins or other moderators.") : allowed ? "Members can delete their own questions." : "Members can only delete their own questions.";
  return (
    <div className="demo-split roles">
      <div>
        <h3>Signed in as</h3><Choices label="Signed in as" items={roles} value={who} onPick={setWho} />
        <h3>Question written by</h3><Choices label="Question written by" items={authors} value={author} onPick={setAuthor} />
      </div>
      <div className={`verdict ${allowed ? "yes" : "no"}`} role="status">
        <span key={`${who}${author}`} className="verdict-mark" aria-hidden="true">{allowed ? <Check size={44} /> : <X size={44} />}</span>
        <p><strong>{allowed ? "Can delete it" : "Not authorised"}</strong>{why}</p>
      </div>
    </div>
  );
}

export const demos = { scan: Scan, fusion: Fusion, packages: Packages, pinch: Pinch, models: Models, regions: Regions, learning: Learning, roles: Roles };
