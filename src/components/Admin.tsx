import React, { useEffect, useState } from 'react';
import { Check, FileText, Link as LinkIcon, Sparkles } from 'lucide-react';
import { buildInviteLink, buildInviteMessage, getDisplayName, PREFIXES } from '../guest';
import { coupleNames } from '../weddingConfig';

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  // Clipboard API is unavailable on plain http (e.g. testing from a phone on the LAN)
  const area = document.createElement('textarea');
  area.value = text;
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (!ok) throw new Error('Copy failed');
}

const labelClass = 'block text-sm font-medium text-[#24476b] mb-2';
const fieldClass =
  'w-full h-12 px-4 rounded-xl border border-[#5b9bd5]/40 bg-white text-[#1b3f66] focus:border-[#2f6aa3] focus:ring-2 focus:ring-[#5b9bd5]/30 outline-none transition-all';

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<string>(PREFIXES[0]);
  const [guestName, setGuestName] = useState('');
  const [invite, setInvite] = useState<{ link: string; message: string; displayName: string } | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = getDisplayName(prefix, guestName);
    if (!displayName) return;
    const link = buildInviteLink(window.location.origin, prefix, guestName);
    setInvite({ link, displayName, message: buildInviteMessage(displayName, link) });
  };

  const copy = async (text: string, success: string) => {
    try {
      await copyText(text);
      setToast(success);
    } catch (err) {
      console.error(err);
      setToast('Could not copy. Please select the text and copy it.');
    }
  };

  return (
    <main className="min-h-screen bg-brand-ivory p-4 sm:p-8 font-sans flex items-center justify-center">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl p-6 sm:p-10 border border-[#5b9bd5]/30">
        <p className="font-names text-4xl text-center text-[#2f6aa3]">{coupleNames}</p>
        <h1 className="text-xl sm:text-2xl text-center mt-2 mb-8 text-[#1b3f66]">Invitation Link Generator</h1>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div>
            <label htmlFor="prefix" className={labelClass}>Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => {
                setPrefix(e.target.value);
                setInvite(null);
              }}
              className={fieldClass}
            >
              {PREFIXES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="guestName" className={labelClass}>Guest Name</label>
            <input
              id="guestName"
              type="text"
              required
              autoComplete="off"
              placeholder="e.g. Sanjaya"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                setInvite(null);
              }}
              className={fieldClass}
            />
          </div>
          <button
            type="submit"
            disabled={!guestName.trim()}
            className="btn-sky w-full h-12 rounded-xl flex items-center justify-center gap-2 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles className="w-4 h-4" /> Generate Link
          </button>
        </form>

        {invite && (
          <div className="mt-8 pt-8 border-t border-[#5b9bd5]/25 space-y-5">
            <div>
              <p className={labelClass}>Generated Link</p>
              <p id="generated-link" className="p-4 rounded-xl bg-[#eaf4fc] text-[#1b3f66] text-sm break-all select-all">{invite.link}</p>
            </div>
            <div>
              <p className={labelClass}>Message Preview</p>
              <p id="generated-message" className="p-4 rounded-xl bg-[#eaf4fc] text-[#24476b] text-sm leading-relaxed whitespace-pre-wrap break-words">
                {invite.message}
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            disabled={!invite}
            onClick={() => invite && copy(invite.link, 'Link copied!')}
            className="h-12 rounded-xl flex items-center justify-center gap-2 font-medium border border-[#2f6aa3]/50 text-[#2f6aa3] hover:bg-[#eaf4fc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LinkIcon className="w-4 h-4" /> Copy Link Only
          </button>
          <button
            type="button"
            disabled={!invite}
            onClick={() => invite && copy(invite.message, 'Message copied!')}
            className="h-12 rounded-xl flex items-center justify-center gap-2 font-medium border border-[#2f6aa3]/50 text-[#2f6aa3] hover:bg-[#eaf4fc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FileText className="w-4 h-4" /> Copy Full Message
          </button>
        </div>
      </div>

      <div role="status" className="fixed bottom-6 inset-x-0 flex justify-center px-4 pointer-events-none">
        {toast && (
          <span className="flex items-center gap-2 bg-[#1b3f66] text-white text-sm rounded-full px-5 py-3 shadow-xl">
            <Check className="w-4 h-4" /> {toast}
          </span>
        )}
      </div>
    </main>
  );
};
