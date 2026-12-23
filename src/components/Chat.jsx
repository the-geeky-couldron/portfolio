import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { answer, starters } from "../lib/answers.js";
import { motionOn } from "../lib/motion.js";
import { Link } from "../lib/router.jsx";

export const ask = (question) => dispatchEvent(new CustomEvent("ask", { detail: question }));

const hello = { id: 0, from: "bot", text: "Hi, I can answer questions about my job, projects and skills.", links: [], suggest: starters };

function Action({ link, close }) {
  if (link.to) return <Link to={link.to} onClick={close}>{link.label}</Link>;
  const outside = link.href.startsWith("http");
  return <a href={link.href} download={link.download} target={outside ? "_blank" : undefined} rel={outside ? "noreferrer" : undefined}>{link.label}</a>;
}

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([hello]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const input = useRef(null);
  const log = useRef(null);
  const launcher = useRef(null);
  const timer = useRef(null);
  const next = useRef(1);
  const back = useRef(null);

  const send = useCallback((question) => {
    const text = question.trim();
    if (!text) return;
    clearTimeout(timer.current);
    setMessages((list) => [...list, { id: next.current++, from: "you", text }]);
    setDraft("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((list) => [...list, { id: next.current++, from: "bot", ...answer(text) }]);
    }, motionOn() ? 520 : 0);
  }, []);

  const close = useCallback((focus = true) => {
    setOpen(false);
    if (!focus) return;
    const target = back.current?.isConnected ? back.current : launcher.current;
    requestAnimationFrame(() => target?.focus());
  }, []);

  useEffect(() => {
    const onAsk = (event) => {
      back.current = document.activeElement;
      setOpen(true);
      if (event.detail) send(event.detail);
    };
    addEventListener("ask", onAsk);
    return () => { removeEventListener("ask", onAsk); clearTimeout(timer.current); };
  }, [send]);

  // Avoid opening the keyboard over the answers on touch screens.
  useEffect(() => { if (open) (matchMedia("(pointer: coarse)").matches ? log.current : input.current)?.focus(); }, [open]);
  useEffect(() => {
    const el = log.current;
    el.scrollTo({ top: el.scrollHeight, behavior: motionOn() ? "smooth" : "instant" });
  }, [messages, typing]);

  const lastId = messages[messages.length - 1].id;

  return (
    <>
      <button ref={launcher} type="button" className="chat-launcher" data-magnetic data-open={open} aria-expanded={open} aria-controls="chat" onClick={() => ask()}>
        <MessageCircle aria-hidden="true" size={22} /> <span>Ask about my work</span>
      </button>
      <section id="chat" className="chat" data-open={open} role="dialog" aria-label="Ask about Aryaroop's work" onKeyDown={(e) => e.key === "Escape" && close()}>
        <div className="chat-head">
          <div>
            <h2>Ask about my work</h2>
            <p>Answers come from my résumé and project notes, not a live AI.</p>
          </div>
          <button type="button" className="icon-button" aria-label="Close chat" onClick={() => close()}><X aria-hidden="true" /></button>
        </div>
        <div className="chat-log" ref={log} role="log" aria-live="polite" tabIndex={0} aria-label="Conversation">
          {messages.map((m) => (
            <div key={m.id} className={`bubble bubble-${m.from}`}>
              <p>{m.text}</p>
              {m.links?.length > 0 && <div className="bubble-links">{m.links.map((l) => <Action key={l.label} link={l} close={() => close(false)} />)}</div>}
              {m.suggest && m.id === lastId && !typing && (
                <div className="bubble-asks">{m.suggest.map((s) => <button key={s} type="button" onClick={() => { send(s); input.current?.focus({ preventScroll: true }); }}>{s}</button>)}</div>
              )}
            </div>
          ))}
          {typing && <div className="bubble bubble-bot typing"><span className="sr-only">Finding an answer</span><i /><i /><i /></div>}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(draft); }}>
          <label htmlFor="chat-input" className="sr-only">Your question</label>
          <input id="chat-input" ref={input} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a question" autoComplete="off" maxLength={200} />
          <button type="submit" aria-label="Send"><SendHorizontal aria-hidden="true" size={20} /></button>
        </form>
      </section>
    </>
  );
}
