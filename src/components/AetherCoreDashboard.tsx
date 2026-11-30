import React, { useMemo, useState } from 'react';
import {
  Activity, ArrowLeft, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, CircleHelp, Clock3, FileText, Globe2, LayoutDashboard,
  MessageCircle, Plus, Radio, Send, Settings2, ShieldCheck,
  Sparkles, Youtube, Zap
} from 'lucide-react';

type Channel = 'WhatsApp' | 'YouTube' | 'Website';
type Draft = { id: number; title: string; channel: Channel; status: 'Needs approval' | 'Approved'; date: string };

const initialDrafts: Draft[] = [
  { id: 1, title: 'AetherTech weekly innovation update', channel: 'WhatsApp', status: 'Needs approval', date: 'Today · 5:30 PM' },
  { id: 2, title: 'Introducing our technology divisions', channel: 'YouTube', status: 'Needs approval', date: 'Tomorrow · 6:00 PM' },
  { id: 3, title: 'Website news and product update', channel: 'Website', status: 'Approved', date: 'Dec 2 · 11:00 AM' },
];

const channelIcon = (channel: Channel) => {
  if (channel === 'WhatsApp') return <MessageCircle size={16} />;
  if (channel === 'YouTube') return <Youtube size={16} />;
  return <Globe2 size={16} />;
};

export function AetherCoreDashboard() {
  const [activeNav, setActiveNav] = useState('Overview');
  const [drafts, setDrafts] = useState(initialDrafts);
  const [draftText, setDraftText] = useState('');
  const [draftChannel, setDraftChannel] = useState<Channel>('WhatsApp');
  const [showComposer, setShowComposer] = useState(false);
  const pending = useMemo(() => drafts.filter((draft) => draft.status === 'Needs approval').length, [drafts]);

  const createDraft = () => {
    if (!draftText.trim()) return;
    setDrafts((items) => [{ id: Date.now(), title: draftText.trim(), channel: draftChannel, status: 'Needs approval', date: 'Just now · Draft' }, ...items]);
    setDraftText('');
    setShowComposer(false);
    setActiveNav('Publishing');
  };

  const approveDraft = (id: number) => {
    setDrafts((items) => items.map((draft) => draft.id === id ? { ...draft, status: 'Approved' } : draft));
  };

  return (
    <main className="min-h-screen bg-[#050914] text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#080f20] p-5 lg:flex lg:flex-col">
          <a href="/" className="mb-10 flex items-center gap-3 text-sm text-slate-400 transition hover:text-cyan-300"><ArrowLeft size={16}/> Back to AetherTech</a>
          <div className="mb-9 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-400/40 bg-cyan-400/10 text-cyan-300"><Zap size={21}/></div>
            <div><div className="font-bold tracking-[0.18em] text-white">AETHERCORE</div><div className="text-[10px] uppercase tracking-[0.2em] text-cyan-400">Command center</div></div>
          </div>
          <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Workspace</div>
          <nav className="space-y-1">
            {[
              ['Overview', LayoutDashboard], ['Content studio', Sparkles], ['Publishing', Send],
              ['Calendar', CalendarDays], ['Analytics', Activity], ['Integrations', Radio], ['Settings', Settings2]
            ].map(([label, Icon]: any) => (
              <button key={label} onClick={() => setActiveNav(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${activeNav === label ? 'border border-cyan-400/20 bg-cyan-400/10 text-cyan-200' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
                <Icon size={17}/>{label}
                {label === 'Publishing' && pending > 0 && <span className="ml-auto rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] text-cyan-200">{pending}</span>}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.06] p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-cyan-200"><ShieldCheck size={15}/> Approval-first mode</div>
            <p className="text-xs leading-5 text-slate-400">Nothing is published automatically from this prototype. Founder approval stays in control.</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 lg:hidden"><Zap size={18}/></div>
              <div><div className="text-xs text-slate-500">AetherTech / Workspace</div><div className="font-semibold">{activeNav}</div></div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[11px] text-amber-200 sm:inline-flex">Prototype · Demo data</span>
              <button aria-label="Notifications" className="rounded-xl border border-white/10 p-2 text-slate-400 hover:text-white"><Bell size={17}/></button>
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 text-xs font-bold text-slate-950">AT</div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl p-5 sm:p-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"><span className="h-1.5 w-1.5 rounded-full bg-cyan-400"/> Brand operations</div><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Your command center.</h1><p className="mt-2 max-w-xl text-sm text-slate-400">Plan, prepare and review AetherTech updates across your digital platforms.</p></div>
              <button onClick={() => setShowComposer(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"><Plus size={17}/> Create content</button>
            </div>

            <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['Pending approvals', String(pending), 'Awaiting founder review', Clock3],
                ['Connected platforms', '0 / 3', 'Integrations not connected', Radio],
                ['Scheduled posts', '1', 'Demo schedule', CalendarDays],
                ['Workflow status', 'Setup', 'Connect services to activate', Activity],
              ].map(([label, value, note, Icon]: any) => <div key={label} className="rounded-2xl border border-white/10 bg-[#0a1222] p-5"><div className="mb-4 flex items-center justify-between text-xs text-slate-400"><span>{label}</span><Icon size={17} className="text-cyan-300"/></div><div className="text-3xl font-semibold">{value}</div><div className="mt-2 text-xs text-slate-500">{note}</div></div>)}
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
              <div className="rounded-2xl border border-white/10 bg-[#0a1222] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between"><div><h2 className="font-semibold">Publishing queue</h2><p className="mt-1 text-xs text-slate-500">Review content before it goes live</p></div><button onClick={() => setActiveNav('Publishing')} className="text-xs text-cyan-300 hover:text-cyan-200">View queue <ArrowUpRight className="ml-1 inline" size={13}/></button></div>
                <div className="space-y-3">
                  {drafts.map((draft) => <div key={draft.id} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="min-w-0"><div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">{channelIcon(draft.channel)} {draft.channel}<span className="text-slate-700">•</span>{draft.date}</div><div className="truncate text-sm font-medium text-slate-200">{draft.title}</div></div>
                      <div className="flex shrink-0 items-center gap-2">
                        {draft.status === 'Needs approval' ? <><span className="rounded-full bg-amber-300/10 px-2.5 py-1 text-[10px] text-amber-200">Needs approval</span><button onClick={() => approveDraft(draft.id)} className="rounded-lg border border-cyan-400/30 px-3 py-2 text-xs text-cyan-200 hover:bg-cyan-400/10">Approve</button></> : <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] text-emerald-300"><Check size={12}/> Approved</span>}
                      </div>
                    </div>
                  </div>)}
                  {drafts.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No drafts yet. Create your first content item.</p>}
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-[#0a1222] p-5">
                  <h2 className="font-semibold">Platform overview</h2><p className="mt-1 text-xs text-slate-500">Integration readiness</p>
                  <div className="mt-5 space-y-4">
                    {[
                      ['WhatsApp Channel', MessageCircle, 'Founder-assisted publishing'],
                      ['YouTube', Youtube, 'API connection required'],
                      ['AetherTech Website', Globe2, 'CMS workflow to be configured'],
                    ].map(([name, Icon, note]: any) => <div key={name} className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan-300"><Icon size={18}/></div><div className="min-w-0 flex-1"><div className="text-sm font-medium">{name}</div><div className="text-[11px] text-slate-500">{note}</div></div><span className="h-2 w-2 rounded-full bg-slate-600" title="Not connected"/></div>)}
                  </div>
                </div>
                <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.10] to-blue-500/[0.04] p-5">
                  <div className="mb-3 flex items-center gap-2 text-cyan-200"><Sparkles size={17}/><span className="text-sm font-semibold">AetherCore intelligence</span></div>
                  <p className="text-sm leading-6 text-slate-300">Your AI content engine will help draft platform-ready updates, adapt tone and organize campaigns. AI generation activates after a secure provider connection is configured.</p>
                  <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400"><CircleHelp size={14}/> No API keys stored in the browser</div>
                </div>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5 text-[11px] text-slate-500"><span>AETHERCORE · AETHERTECH INTERNAL WORKSPACE</span><span>Hybrid publishing · Founder approval required</span></div>
          </div>
        </section>
      </div>

      {showComposer && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"><div className="w-full max-w-lg rounded-2xl border border-cyan-400/20 bg-[#0a1222] p-6 shadow-2xl shadow-cyan-950/30"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-semibold">Create a content draft</h2><p className="mt-1 text-xs text-slate-400">Add an idea to the founder approval queue.</p></div><button onClick={() => setShowComposer(false)} className="text-slate-400 hover:text-white">✕</button></div><label className="mb-2 block text-xs text-slate-400">Platform</label><div className="relative mb-4"><select value={draftChannel} onChange={(event) => setDraftChannel(event.target.value as Channel)} className="w-full appearance-none rounded-xl border border-white/10 bg-[#050914] px-3 py-3 text-sm text-white outline-none focus:border-cyan-400"><option>WhatsApp</option><option>YouTube</option><option>Website</option></select><ChevronDown className="pointer-events-none absolute right-3 top-3.5 text-slate-500" size={16}/></div><label className="mb-2 block text-xs text-slate-400">Content idea or draft title</label><textarea value={draftText} onChange={(event) => setDraftText(event.target.value)} rows={4} placeholder="e.g. Announce the latest AetherSoft Studio update..." className="w-full resize-none rounded-xl border border-white/10 bg-[#050914] p-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-400"/><div className="mt-5 flex justify-end gap-2"><button onClick={() => setShowComposer(false)} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300">Cancel</button><button onClick={createDraft} disabled={!draftText.trim()} className="rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40">Add to approval queue</button></div></div></div>}
    </main>
  );
}
