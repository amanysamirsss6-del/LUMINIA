import { useEffect, useRef, useState } from 'react';
import './VisitorChat.css';
import { supabase } from './supabaseClient';

const prefersArabic =
  typeof navigator !== 'undefined' &&
  (navigator.language || '').toLowerCase().startsWith('ar');

const GREETING = prefersArabic
  ? 'أهلاً! أنا LUMI، مساعدة LUMINIA. أقدر أشرحلك لومينيا بتعمل إيه وإزاي تشاركي فكرتك.'
  : "Hi! I'm LUMI, the LUMINIA assistant. I can explain what LUMINIA does and how to share an idea.";

export default function VisitorChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', text: GREETING }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy, open]);

  async function handleSubmit(event) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const history = [...messages, { role: 'user', text }];
    setMessages(history);
    setInput('');
    setError('');
    setBusy(true);

    try {
      const { data, error: invokeError } = await supabase.functions.invoke('chat', {
        body: { messages: history.map((m) => ({ role: m.role, text: m.text })) },
      });

      if (invokeError) throw invokeError;
      const reply = data && data.reply;
      if (!reply) throw new Error('Empty reply from chat function');

      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch (err) {
      console.error('LUMINIA chat error', err);
      setError(
        prefersArabic
          ? 'حصلت مشكلة في الاتصال. جرّبي تاني بعد شوية.'
          : 'Something went wrong. Please try again in a moment.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <div className="lc-panel" role="dialog" aria-label="LUMINIA assistant">
          <div className="lc-head">
            <div className="lc-head-text">
              <strong>LUMI</strong>
              <span>{prefersArabic ? 'مساعدة LUMINIA' : 'LUMINIA assistant'}</span>
            </div>
            <button
              type="button"
              className="lc-close"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="lc-body" ref={scrollRef}>
            {messages.map((m, i) => (
              <div key={i} className={`lc-msg lc-${m.role}`}>
                {m.text}
              </div>
            ))}
            {busy && <div className="lc-msg lc-assistant lc-typing">···</div>}
            {error && <div className="lc-error">{error}</div>}
          </div>

          <form className="lc-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={prefersArabic ? 'اكتبي سؤالك…' : 'Ask a question…'}
              maxLength={800}
              disabled={busy}
              aria-label="Message"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send">
              ➤
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="lc-launcher"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? (
          <span aria-hidden="true">×</span>
        ) : (
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 3C6.99 3 3 6.36 3 10.5c0 2.3 1.26 4.35 3.24 5.71-.14 1.02-.6 2.2-1.5 3.29 1.7-.2 3.06-.83 4.02-1.49.99.26 2.05.4 3.24.4 5.01 0 9-3.36 9-7.5S17.01 3 12 3z"
            />
          </svg>
        )}
      </button>
    </>
  );
}
