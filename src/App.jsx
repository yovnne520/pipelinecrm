import React, { useState } from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'

const DEFAULT_LANG = 'en'

const ICONS = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  layers: <><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></>,
  bar: <><path d="M3 3v18h18"/><rect x="7" y="10" width="3" height="8"/><rect x="12" y="6" width="3" height="12"/><rect x="17" y="13" width="3" height="5"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
  search: <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>, check: <path d="m20 6-11 11-5-5"/>, chevron: <path d="m9 18 6-6-6-6"/>,
  globe: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>, phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/></>, trend: <><path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/></>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
}
function Icon({ name, size = 18, className = '' }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>{ICONS[name] || ICONS.grid}</svg>
}

const C = {
  en: {
    explore: 'View live pipeline', asAdmin: 'Enter as manager', signIn: 'Sign in', signOut: 'Sign out',
    tagline: 'Sales CRM & pipeline', hero1: 'Close more deals.', hero2: 'With less chaos.',
    heroDesc: 'A CRM that stays out of your way. Kanban pipeline, contact management and role-based access — open the demo now.',
    f1: 'Visual pipeline', f1d: 'Move deals across stages with one click. Your whole funnel at a glance.',
    f2: 'Contact management', f2d: 'Every conversation and deal connected to the right person.',
    f3: 'Team & permissions', f3d: 'Reps see their deals. Managers see the entire team.',
    anyPwd: 'Any password works in this demo', oneClick: 'One-click demo', member: 'Sales rep', admin: 'Manager',
    deals: 'Deals', pipeline: 'Deal pipeline', reports: 'Reports', settings: 'Settings', search: 'Search deals, contacts…',
    discovery: 'Discovery', proposal: 'Proposal', negotiation: 'Negotiation', won: 'Closed won',
    totalValue: 'total value', all: 'All', advance: 'Advance', noDeals: 'No deals', recentActivity: 'Recent activity',
    managerReports: 'Manager reports', pipelineValue: 'Pipeline value', wonThisMonth: 'Won this month',
    teamPerformance: 'Team performance', rep: 'Rep', value: 'Value', contacts: 'Contacts',
    addDeal: 'New deal', export: 'Export', demo: 'DEMO', live: 'LIVE', rep: 'Rep', password: 'Password',
    noSignup: 'No sign-up', fullPipeline: 'Full kanban pipeline', roles: 'Role-based access',
    today: 'Today', yesterday: 'Yesterday', dec1: 'Dec 1', callWith: 'Call with', sentProposal: 'Sent proposal to', closedDeal: 'Closed deal with',
    contactsSub: 'Activity across your team', liveActivity: 'Live team activity', systemData: 'Team-wide performance and deal data',
  },
  zh: {
    explore: '查看在线销售管道', asAdmin: '以经理身份进入', signIn: '登录', signOut: '退出登录',
    tagline: '销售 CRM 与管道管理', hero1: '成交更多，', hero2: '更少混乱。',
    heroDesc: '一个不添乱的 CRM。看板式管道、联系人管理、角色权限——立即打开演示。',
    f1: '可视化销售管道', f1d: '一键推进商机阶段，整个漏斗尽收眼底。',
    f2: '联系人管理', f2d: '每一次沟通与商机，都关联到对应的人。',
    f3: '团队与权限', f3d: '销售看自己的商机，经理看整个团队。',
    anyPwd: '演示模式下任意密码均可登录', oneClick: '一键体验', member: '销售代表', admin: '销售经理',
    deals: '商机', pipeline: '销售管道', reports: '报表', settings: '设置', search: '搜索商机、联系人…',
    discovery: '初步接洽', proposal: '方案报价', negotiation: '谈判中', won: '已成交',
    totalValue: '总金额', all: '全部', advance: '推进', noDeals: '暂无商机', recentActivity: '最近活动',
    managerReports: '经理报表', pipelineValue: '管道金额', wonThisMonth: '本月成交',
    teamPerformance: '团队业绩', rep: '销售', value: '金额', contacts: '联系人',
    addDeal: '新建商机', export: '导出', demo: '演示', live: '实时', password: '密码',
    noSignup: '无需注册', fullPipeline: '完整看板管道', roles: '角色权限',
    today: '今天', yesterday: '昨天', dec1: '12月1日', callWith: '与', sentProposal: '已向', closedDeal: '已与', 
    contactsSub: '团队动态一览', liveActivity: '实时团队动态', systemData: '全团队业绩与商机数据',
  },
}

const SEED = {
  users: [
    { id: 'u1', name: 'Alex Rivera', email: 'alex@demo.com', role: 'member', color: '#BE123C' },
    { id: 'u2', name: 'Jordan Blake', email: 'jordan@demo.com', role: 'admin', color: '#B45309' },
  ],
  stages: [
    { k: 'discovery', color: '#0284C7', bg: '#E0F2FE' }, { k: 'proposal', color: '#B45309', bg: '#FEF3C7' },
    { k: 'negotiation', color: '#7C3AED', bg: '#EDE9FE' }, { k: 'won', color: '#047857', bg: '#D1FAE5' },
  ],
  deals: [
    { id: 1, company: 'Acme Corp', contact: 'Sarah Chen', value: 12000, stage: 'discovery', owner: 'u1' },
    { id: 2, company: 'TechFlow', contact: 'Mike Ross', value: 8500, stage: 'proposal', owner: 'u1' },
    { id: 3, company: 'Global Metrics', contact: 'Anna Lee', value: 23000, stage: 'won', owner: 'u2' },
    { id: 4, company: 'Bright Labs', contact: 'Tom Wong', value: 5400, stage: 'discovery', owner: 'u1' },
    { id: 5, company: 'Nexus Inc', contact: 'Lisa Park', value: 18000, stage: 'negotiation', owner: 'u2' },
    { id: 6, company: 'Vertex AI', contact: 'John Kim', value: 7200, stage: 'proposal', owner: 'u1' },
  ],
  activity: [
    { k: 'callWith', who: 'Sarah Chen · Acme Corp', time: 'today', time2: '10:30', icon: 'phone' },
    { k: 'sentProposal', who: 'TechFlow', time: 'yesterday', time2: '16:15', icon: 'mail' },
    { k: 'closedDeal', who: 'Global Metrics', time: 'dec1', time2: '14:00', icon: 'check' },
  ],
}
function loadSession() { try { return JSON.parse(localStorage.getItem('crm_session') || 'null') } catch { return null } }
function loadLang() { try { return localStorage.getItem('crm_lang') || DEFAULT_LANG } catch { return DEFAULT_LANG } }
function Avatar({ name, color = '#BE123C' }) {
  const initials = name.split(' ').map(x => x[0]).slice(0, 2).join('')
  return <span className="inline-flex items-center justify-center rounded-full text-white font-semibold flex-none" style={{ background: color, width: 34, height: 34, fontSize: 12 }}>{initials}</span>
}
function LangToggle({ lang, setLang }) {
  return <button onClick={() => setLang(lang === 'en' ? 'zh' : 'en')} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-500 hover:text-rose-700 hover:bg-rose-50 transition"><Icon name="globe" size={15}/>{lang === 'en' ? '中文' : 'EN'}</button>
}
function Sidebar({ session, t, lang, setLang, onLogout }) {
  const items = [
    { k: 'grid', label: t.pipeline, to: '/app' }, { k: 'layers', label: t.deals, to: '/app' },
    { k: 'users', label: t.contacts, to: '/app' },
    ...(session.role === 'admin' ? [{ k: 'bar', label: t.reports, to: '/admin' }] : []),
    { k: 'settings', label: t.settings, to: '/app' },
  ]
  return (
    <aside className="w-60 flex-none min-h-screen flex flex-col border-r border-stone-200" style={{ background: '#FBFAF7' }}>
      <Link to="/" className="flex items-center gap-3 px-6 py-6 border-b border-stone-200">
        <span className="w-9 h-9 rounded-lg flex items-center justify-center text-white" style={{background:'#9F1239'}}><Icon name="layers" size={19}/></span>
        <span className="font-display text-stone-900 text-[18px] font-semibold tracking-tight">Pipeline<span style={{color:'#BE123C'}}>CRM</span></span>
      </Link>
      <nav className="flex-1 px-3 py-6 space-y-1">
        <div className="px-3 mb-3 text-[10px] font-semibold tracking-[0.16em] text-stone-400 uppercase">Workspace</div>
        {items.map((it, i) => <Link key={i} to={it.to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${i === 0 ? 'crm-nav-active' : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'}`}><Icon name={it.k} size={17}/>{it.label}</Link>)}
      </nav>
      <div className="px-5 pb-4"><div className="border-t border-stone-200 pt-4"><div className="flex items-center gap-2 text-rose-700 text-[11px] font-semibold tracking-wide uppercase"><span className="w-1.5 h-1.5 bg-rose-600 rounded-full"/>{t.live} {t.demo}</div><p className="text-stone-400 text-[11px] leading-relaxed mt-1.5">{lang === 'zh' ? '交互式演示，可点击推进商机阶段。' : 'Interactive demo — try advancing a deal.'}</p></div></div>
      <div className="px-4 py-4 border-t border-stone-200 flex items-center gap-3">
        <Avatar name={session.name} color={session.color}/>
        <div className="flex-1 min-w-0"><div className="text-stone-800 text-xs font-medium truncate">{session.name}</div><div className="text-stone-400 text-[10px] truncate">{session.email}</div></div>
        <button onClick={onLogout} className="text-stone-400 hover:text-stone-800 transition"><Icon name="logout" size={17}/></button>
      </div>
    </aside>
  )
}
function Topbar({ t, lang, setLang }) {
  return (
    <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="relative w-72"><Icon name="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"/>
        <input placeholder={t.search} className="w-full bg-stone-50 border border-stone-200 rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-rose-500 focus:bg-white transition"/></div>
      <div className="flex items-center gap-2"><LangToggle lang={lang} setLang={setLang}/>
        <button className="relative p-2 rounded-lg text-stone-500 hover:bg-stone-100"><Icon name="bell" size={18}/><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-orange-500 rounded-full"/></button>
        <span className="mx-1 w-px h-6 bg-stone-200"/><Avatar name="Alex Rivera" color="#BE123C"/></div>
    </header>
  )
}
function DealCard({ d, t, onAdvance, canAdvance }) {
  const st = SEED.stages.find(s => s.k === d.stage)
  return (
    <div className="bg-white rounded-lg border border-stone-200 p-3.5 hover:shadow-md hover:border-stone-300 transition group">
      <div className="flex items-start justify-between gap-2"><span className="text-sm font-semibold text-stone-800 leading-tight">{d.company}</span><Icon name="more" size={15} className="text-stone-300 group-hover:text-stone-500 flex-none"/></div>
      <div className="mt-2 flex items-center gap-1.5 text-[11px] text-stone-400"><Icon name="users" size={12}/>{d.contact}</div>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-display text-[15px] font-semibold text-stone-900 tabular-nums">${d.value.toLocaleString()}</span>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{background:st.bg,color:st.color}}>{t[d.stage]}</span>
      </div>
      {canAdvance && <button onClick={() => onAdvance(d)} className="mt-3 w-full py-1.5 rounded-md border border-stone-200 text-[11px] font-medium text-stone-600 hover:bg-rose-600 hover:text-white hover:border-rose-600 transition flex items-center justify-center gap-1.5">{t.advance}<Icon name="arrow" size={12}/></button>}
    </div>
  )
}
function Landing({ onDemo, t, lang, setLang }) {
  return (
    <div className="crm-landing min-h-screen">
      <header className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3"><span className="w-9 h-9 rounded-lg flex items-center justify-center text-white" style={{background:'#9F1239'}}><Icon name="layers" size={19}/></span><span className="font-display text-lg font-semibold text-stone-900">Pipeline<span style={{color:'#BE123C'}}>CRM</span></span></div>
        <div className="flex items-center gap-3"><LangToggle lang={lang} setLang={setLang}/><Link to="/login" className="px-4 py-2 text-sm font-medium text-stone-600 hover:text-rose-700">{t.signIn}</Link>
          <button onClick={() => onDemo('member')} className="px-4 py-2 rounded-lg text-white text-sm font-medium hover:bg-rose-800 transition" style={{background:'#9F1239'}}>{t.explore}</button></div>
      </header>
      <main className="max-w-6xl mx-auto px-8 pt-16 pb-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-rose-700 text-[11px] font-semibold tracking-[0.16em] uppercase"><span className="w-6 h-px bg-rose-600"/>{t.tagline}</div>
            <h1 className="mt-6 font-display text-[58px] leading-[1.06] font-semibold tracking-tight text-stone-900">{t.hero1}<br/><em className="crm-serif" style={{color:'#BE123C'}}>{t.hero2}</em></h1>
            <p className="mt-6 text-[17px] text-stone-500 leading-relaxed max-w-lg serif-body">{t.heroDesc}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => onDemo('member')} className="px-7 py-3.5 rounded-lg text-white font-medium hover:bg-rose-800 transition shadow-lg flex items-center gap-2" style={{background:'#9F1239'}}>{t.explore}<Icon name="chevron" size={16}/></button>
              <button onClick={() => onDemo('admin')} className="px-7 py-3.5 rounded-lg border border-stone-300 text-stone-700 font-medium hover:border-rose-600 hover:text-rose-700 transition">{t.asAdmin}</button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-stone-400"><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-rose-600"/>{t.noSignup}</span><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-rose-600"/>{t.fullPipeline}</span><span className="flex items-center gap-2"><Icon name="check" size={14} className="text-rose-600"/>{t.roles}</span></div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl" style={{background:'radial-gradient(circle,rgba(190,18,60,.14),transparent 70%)'}}/>
            <div className="relative bg-white rounded-xl border border-stone-200 shadow-2xl shadow-stone-900/10 overflow-hidden">
              <div className="h-10 bg-stone-800 flex items-center gap-1.5 px-4"><span className="w-2.5 h-2.5 rounded-full bg-rose-400"/><span className="w-2.5 h-2.5 rounded-full bg-amber-400"/><span className="w-2.5 h-2.5 rounded-full bg-rose-400"/><span className="ml-4 text-[10px] text-stone-400 font-mono">app.pipelinecrm.io/deals</span></div>
              <div className="p-4 grid grid-cols-4 gap-2.5">
                {SEED.stages.map(s => { const ds = SEED.deals.filter(d => d.stage === s.k); return (
                  <div key={s.k} className="rounded-lg p-2" style={{background:'#F7F5F0'}}>
                    <div className="flex items-center justify-between mb-2"><span className="text-[10px] font-semibold" style={{color:s.color}}>{t[s.k]}</span><span className="text-[10px] text-stone-400">{ds.length}</span></div>
                    <div className="space-y-1.5">{ds.slice(0,2).map(d => <div key={d.id} className="bg-white rounded border border-stone-200 p-2"><div className="text-[10px] font-semibold text-stone-700 truncate">{d.company}</div><div className="font-display text-[11px] font-semibold text-stone-900 mt-1">${(d.value/1000).toFixed(1)}k</div></div>)}{ds.length===0 && <div className="text-[10px] text-stone-300 py-2 text-center">—</div>}</div>
                  </div>
                )})}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-24 border-t border-stone-200 pt-12 grid md:grid-cols-3 gap-10">
          {[[ 'layers', 'f1', 'f1d' ], ['users','f2','f2d'], ['trend','f3','f3d']].map(([ic, tt, dd], i) => (
            <div key={tt}><div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{background:'#FFF1F2',color:'#BE123C'}}><Icon name={ic} size={20}/></div>
              <div className="mt-4 text-[11px] font-semibold text-rose-700 tracking-wider">0{i+1}</div>
              <h3 className="mt-1 font-display text-xl font-semibold text-stone-900">{t[tt]}</h3><p className="mt-2 text-sm text-stone-500 leading-relaxed serif-body">{t[dd]}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
function Login({ onLogin, onDemo, t, lang, setLang }) {
  const [email, setEmail] = useState('')
  function submit(e) { e.preventDefault(); const u = SEED.users.find(x => x.email === email.toLowerCase()); if (u) onLogin(u) }
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between p-12 text-white" style={{background:'#881337'}}>
        <Link to="/" className="flex items-center gap-3"><span className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/10"><Icon name="layers" size={19}/></span><span className="font-display text-lg font-semibold">PipelineCRM</span></Link>
        <div><div className="w-12 h-px bg-rose-400 mb-6"/><h2 className="font-display text-4xl leading-tight font-semibold">{t.hero1}<br/>{t.hero2}</h2><p className="mt-5 text-rose-100/70 leading-relaxed max-w-md serif-body">{t.heroDesc}</p></div>
        <div className="text-xs text-rose-100/40">© 2026 PipelineCRM · {t.demo}</div>
      </div>
      <div className="flex items-center justify-center p-8" style={{background:'#FBFAF7'}}>
        <div className="w-full max-w-sm"><div className="flex justify-end mb-6"><LangToggle lang={lang} setLang={setLang}/></div>
          <h1 className="font-display text-3xl font-semibold text-stone-900">{t.signIn}</h1><p className="mt-2 text-sm text-stone-500">{t.anyPwd}</p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <div><label className="text-xs font-medium text-stone-600">{t.email}</label><input value={email} onChange={e => setEmail(e.target.value)} placeholder="alex@demo.com" className="mt-1.5 w-full bg-white border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-rose-500"/></div>
            <div><label className="text-xs font-medium text-stone-600">{t.password}</label><input type="password" placeholder="••••••••" className="mt-1.5 w-full bg-white border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-rose-500"/></div>
            <button className="w-full py-3 rounded-lg text-white font-medium hover:bg-rose-800 transition" style={{background:'#9F1239'}}>{t.signIn}</button>
          </form>
          <div className="mt-8 pt-6 border-t border-stone-200 text-center"><p className="text-xs text-stone-400 mb-3">{t.oneClick}</p><div className="flex gap-3"><button onClick={() => onDemo('member')} className="flex-1 py-2.5 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-700 hover:border-rose-600 hover:text-rose-700">{t.member}</button><button onClick={() => onDemo('admin')} className="flex-1 py-2.5 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-700 hover:border-rose-600 hover:text-rose-700">{t.admin}</button></div></div>
        </div>
      </div>
    </div>
  )
}
function Dashboard({ session, t, lang }) {
  const [deals, setDeals] = useState(SEED.deals)
  const [filter, setFilter] = useState('all')
  const visible = session.role === 'admin' ? deals : deals.filter(d => d.owner === session.id)
  const filtered = filter === 'all' ? visible : visible.filter(d => d.stage === filter)
  const total = visible.reduce((s, d) => s + d.value, 0)
  function advance(deal) { const idx = SEED.stages.findIndex(s => s.k === deal.stage); if (idx < SEED.stages.length - 1) { const next = SEED.stages[idx + 1].k; setDeals(deals.map(d => d.id === deal.id ? { ...d, stage: next } : d)) } }
  return (
    <div>
      <div className="flex items-end justify-between mb-7">
        <div><h1 className="font-display text-[30px] font-semibold tracking-tight text-stone-900">{t.pipeline}</h1><p className="text-sm text-stone-500 mt-1">{visible.length} {t.deals.toLowerCase()} · <span className="font-display font-semibold text-stone-800">${total.toLocaleString()}</span> {t.totalValue}</p></div>
        <button className="flex items-center gap-2 px-4 py-2.5 text-white rounded-lg text-sm font-medium hover:bg-rose-800 shadow-lg" style={{background:'#9F1239'}}><Icon name="plus" size={15}/>{t.addDeal}</button>
      </div>
      <div className="flex gap-2 mb-5 flex-wrap">{[['all',t.all], ...SEED.stages.map(s => [s.k, t[s.k]])].map(([k,l]) => <button key={k} onClick={() => setFilter(k)} className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${filter === k ? 'text-white border-transparent' : 'bg-white text-stone-500 border-stone-200 hover:border-emerald-500'}`} style={filter === k ? {background:'#9F1239'} : {}}>{l}</button>)}</div>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {SEED.stages.map(s => { const sd = filtered.filter(d => d.stage === s.k); return (
          <div key={s.k} className="rounded-xl p-3 min-h-[280px] border border-stone-200" style={{background:'#F7F5F0'}}>
            <div className="flex items-center justify-between px-1 mb-3 pb-3 border-b" style={{borderColor:'#E7E3DA'}}><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{background:s.color}}/><span className="font-display text-sm font-semibold text-stone-800">{t[s.k]}</span></div><span className="text-[11px] text-stone-400 px-2 py-0.5 bg-white rounded-full">{sd.length}</span></div>
            <div className="space-y-2.5">{sd.map(d => <DealCard key={d.id} d={d} t={t} onAdvance={advance} canAdvance={d.stage !== 'won'}/>)}{sd.length === 0 && <div className="text-xs text-stone-300 py-10 text-center">{t.noDeals}</div>}</div>
          </div>
        )})}
      </div>
      <div className="mt-6 bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between"><div><h3 className="font-display text-base font-semibold text-stone-900">{t.recentActivity}</h3><p className="text-xs text-stone-400 mt-1">{t.liveActivity}</p></div><span className="flex items-center gap-1.5 text-[11px] text-rose-700 font-medium"><span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse"/>{t.live}</span></div>
        <div className="divide-y divide-stone-50">{SEED.activity.map((a, i) => <div key={i} className="px-6 py-3 flex items-center gap-3.5 hover:bg-stone-50/60 transition"><span className="w-8 h-8 rounded-full flex items-center justify-center" style={{background:'#FFF1F2',color:'#BE123C'}}><Icon name={a.icon} size={15}/></span><div className="flex-1 text-sm"><span className="text-stone-700">{t[a.k]}</span><span className="font-medium text-stone-900 ml-1">{a.who}</span></div><span className="text-xs text-stone-400">{t[a.time]} · {a.time2}</span></div>)}</div>
      </div>
    </div>
  )
}
function Admin({ t, lang }) {
  const total = SEED.deals.reduce((s, d) => s + d.value, 0)
  return (
    <div>
      <div className="mb-7"><h1 className="font-display text-[30px] font-semibold tracking-tight text-stone-900">{t.managerReports}</h1><p className="text-sm text-stone-500 mt-1">{t.systemData}</p></div>
      <div className="grid sm:grid-cols-3 gap-5">[[t.pipelineValue,'$'+total.toLocaleString()], [t.deals, String(SEED.deals.length)], [t.wonThisMonth, '1']].map(([l,v],i) => <div key={l} className="bg-white rounded-xl border border-stone-200 p-5 relative overflow-hidden"><div className="absolute top-0 left-0 w-full h-0.5" style={{background:['#BE123C','#0284C7','#7C3AED'][i]}}/><div className="text-[13px] text-stone-500">{l}</div><div className="mt-2 font-display text-3xl font-semibold text-stone-900 tabular-nums">{v}</div></div>)}</div>
      <div className="mt-6 bg-white rounded-xl border border-stone-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-stone-100"><h3 className="font-display text-base font-semibold">{t.teamPerformance}</h3></div>
        <table className="w-full text-sm"><thead className="bg-stone-50 text-stone-500"><tr><th className="text-left font-medium px-6 py-3">{t.rep}</th><th className="text-left font-medium px-6 py-3">{t.deals}</th><th className="text-left font-medium px-6 py-3">{t.value}</th></tr></thead>
          <tbody className="divide-y divide-stone-50">{SEED.users.map(u => { const ds = SEED.deals.filter(d => d.owner === u.id); return <tr key={u.id} className="hover:bg-stone-50/60"><td className="px-6 py-4 flex items-center gap-3"><Avatar name={u.name} color={u.color}/><span className="font-medium text-stone-800">{u.name}</span></td><td className="px-6 py-4 text-stone-600">{ds.length}</td><td className="px-6 py-4 font-display font-semibold text-stone-900">${ds.reduce((s,d)=>s+d.value,0).toLocaleString()}</td></tr> })}</tbody></table>
      </div>
    </div>
  )
}
export default function App() {
  const [session, setSession] = useState(loadSession)
  const [lang, setLangState] = useState(loadLang)
  const navigate = useNavigate()
  const t = C[lang]
  function setLang(v) { setLangState(v); try { localStorage.setItem('crm_lang', v) } catch {} }
  function login(u) { setSession(u); localStorage.setItem('crm_session', JSON.stringify(u)); navigate('/app') }
  function demo(role) { login(SEED.users.find(u => u.role === role) || SEED.users[0]) }
  function logout() { setSession(null); localStorage.removeItem('crm_session'); navigate('/') }
  const shell = (page) => <div className="flex min-h-screen" style={{background:'#FBFAF7'}}><Sidebar session={session} t={t} lang={lang} setLang={setLang} onLogout={logout}/><div className="flex-1 min-w-0"><Topbar t={t} lang={lang} setLang={setLang}/><main className="p-8">{page}</main></div></div>
  return (
    <Routes>
      <Route path="/" element={<Landing onDemo={demo} t={t} lang={lang} setLang={setLang}/>} />
      <Route path="/login" element={<Login onLogin={login} onDemo={demo} t={t} lang={lang} setLang={setLang}/>} />
      <Route path="/app" element={session ? shell(<Dashboard session={session} t={t} lang={lang}/>) : <Navigate to="/login"/>} />
      <Route path="/admin" element={session?.role === 'admin' ? shell(<Admin t={t} lang={lang}/>) : <Navigate to="/login"/>} />
      <Route path="*" element={<Navigate to="/"/>} />
    </Routes>
  )
}
