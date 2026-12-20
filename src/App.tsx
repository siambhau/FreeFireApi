import './index.css'
import './App.css'
import './refresh.css'
import { useState, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import {
  Key, Shirt, Ban, Link2, ImageIcon, Ticket, User, Users,
  Shield, Unlock, Edit3, Tag, Package, Map, Globe,
  List, AlertTriangle, Phone, Zap, Menu, ExternalLink, Send,
  Star, UserCheck, ScrollText, Gift, Wallet, KeyRound, BookOpen,
} from 'lucide-react'
import { API_GROUPS, NAV_ITEMS, REGIONS, getTotalEndpoints } from './data/nav'
import { S1, S2, S3, S4, S5, S6, S7 } from './components/SectionsPart1'
import { S8, S9, S10, S11, S12, S13, S14 } from './components/SectionsPart2'
import { S15, S16, S17, S18, S19, S20 } from './components/SectionsPart3'
import {
  BaseAuthSection,
  AllGroupsSection,
  RegionsSection,
  ErrorReferenceSection,
  ContactSection,
} from './components/ReferenceSections'

const ICONS: Record<string, ReactNode> = {
  's-base':    <Globe size={15} />,
  's-groups':  <List size={15} />,
  's1':        <Key size={15} />,
  's2':        <Shirt size={15} />,
  's3':        <Ban size={15} />,
  's4':        <Link2 size={15} />,
  's5':        <ImageIcon size={15} />,
  's6':        <Ticket size={15} />,
  's7':        <User size={15} />,
  's8':        <Users size={15} />,
  's9':        <Shield size={15} />,
  's10':       <Unlock size={15} />,
  's11':       <Edit3 size={15} />,
  's12':       <Tag size={15} />,
  's13':       <Package size={15} />,
  's14':       <Map size={15} />,
  's15':       <UserCheck size={15} />,
  's16':       <ScrollText size={15} />,
  's17':       <Gift size={15} />,
  's18':       <Wallet size={15} />,
  's19':       <KeyRound size={15} />,
  's20':       <BookOpen size={15} />,
  's-regions': <Globe size={15} />,
  's-errors':  <AlertTriangle size={15} />,
  's-contact': <Phone size={15} />,
}

const BUY_KEY_URL =
  'https://telegram.me/SiamBhau?text=https%3A%2F%2Ffreefireapi.cv%0A%0AHi%20%40SiamBhau%20%F0%9F%91%8B,%20I%20want%20to%20BUY%20a%20Premium%20API%20key%20for%20the%20Free%20Fire%20Centralized%20API.%20Please%20share%20your%20available%20plans,%20pricing%20%26%20payment%20methods.%20%F0%9F%92%8E'

const FREE_KEY_URL =
  'https://telegram.me/SiamBhau?text=https%3A%2F%2Ffreefireapi.cv%0A%0AHi%20%40SiamBhau%20%F0%9F%91%8B,%20I%27d%20like%20to%20get%20a%20FREE%20API%20key%20for%20the%20Free%20Fire%20Info%20endpoints.%20Could%20you%20please%20activate%20one%20for%20me%3F%20%F0%9F%99%8F'

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [active, setActive] = useState('s-base')
  const obsRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const els = NAV_ITEMS.map(n => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    obsRef.current = new IntersectionObserver(
      entries => {
        const vis = entries.filter(e => e.isIntersecting)
        if (vis.length > 0) {
          const top = vis.reduce((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? a : b))
          setActive(top.target.id)
        }
      },
      { rootMargin: '-56px 0px -55% 0px', threshold: 0 }
    )
    els.forEach(el => obsRef.current!.observe(el))
    return () => obsRef.current?.disconnect()
  }, [])

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (window.innerWidth < 920) onClose()
  }

  const general = NAV_ITEMS.filter(n => n.group === 'general')
  const api = NAV_ITEMS.filter(n => n.group === 'api')
  const ref = NAV_ITEMS.filter(n => n.group === 'ref')

  const Item = ({ n }: { n: (typeof NAV_ITEMS)[0] }) => (
    <button
      className={`sidebar-item${active === n.id ? ' active' : ''}`}
      onClick={() => go(n.id)}
    >
      <span className="sidebar-icon">{ICONS[n.id]}</span>
      <span className="sidebar-label">{n.label}</span>
      {n.free && <span className="sidebar-free">FREE</span>}
      {n.count !== undefined && <span className="sidebar-count">{n.count}</span>}
    </button>
  )

  return (
    <>
      <div className={`sidebar-overlay${open ? ' open' : ''}`} onClick={onClose} />
      <nav className={`sidebar${open ? ' open' : ''}`} aria-label="API Documentation Navigation">
        <div className="sidebar-inner">
          <div className="sidebar-group">
            <div className="sidebar-group-label">General</div>
            {general.map(n => <Item key={n.id} n={n} />)}
          </div>
          <div className="sidebar-group">
            <div className="sidebar-group-label">API Groups</div>
            {api.map(n => <Item key={n.id} n={n} />)}
          </div>
          <div className="sidebar-group">
            <div className="sidebar-group-label">Reference</div>
            {ref.map(n => <Item key={n.id} n={n} />)}
          </div>
        </div>
      </nav>
    </>
  )
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <header className={`topbar${scrolled ? ' scrolled' : ''}`}>
      <a className="topbar-brand" href="#">
        <div className="topbar-logo">
          <Zap size={18} strokeWidth={2.5} />
        </div>
        <span className="topbar-name">FF<span>API</span></span>
        <span className="topbar-ver">v8.0</span>
      </a>
      <div className="topbar-sep" />
      <div className="topbar-right">
        <div className="tb-status">
          <span className="tb-status-dot" />
          API Online
        </div>
        <a className="tb-btn" href="https://telegram.me/SiamBhau" target="_blank" rel="noreferrer">
          <Send size={13} />
          Telegram
        </a>
        <a className="tb-btn primary" href={BUY_KEY_URL} target="_blank" rel="noreferrer">
          <Key size={13} />
          Get API Key
        </a>
        <button className="hamburger" onClick={onMenu} aria-label="Menu">
          <Menu size={18} />
        </button>
      </div>
    </header>
  )
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const totalEndpoints = getTotalEndpoints()

  return (
    <div className="docs-layout">
      <Topbar onMenu={() => setSidebarOpen(o => !o)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="docs-main">
        <div className="docs-content">
          <div className="hero animate-fadeup">
            <div className="hero-bg-shape" />
            <div className="hero-bg-shape2" />
            <div className="hero-tag">
              <Zap size={11} />
              PREMIUM
            </div>
            <h1 className="hero-title">
              Free Fire <span className="accent">Centralized API</span>
            </h1>
            <p className="hero-desc">
              The most complete <strong>Centralized REST API for Free Fire</strong> — Player Info, JWT Generator, Ban Check, Guild Tools, Friend Actions, Bind/Unbind, Wallet Info, Login History, Wish List, Outfit Renderer, Pass History Albums and more. <strong>{totalEndpoints} endpoints across {API_GROUPS.length} groups</strong>, all in one place. Want to test the APIs for free? Use{' '}
              <a href="https://freefireapi.cv/TryAllApi" target="_blank" rel="noreferrer">TryAllApi</a>.
            </p>
            <div className="hero-cta">
              <a className="hero-btn primary" href={BUY_KEY_URL} target="_blank" rel="noreferrer">
                <Key size={14} />
                Premium Key — Buy Now
              </a>
              <a className="hero-btn secondary" href={FREE_KEY_URL} target="_blank" rel="noreferrer">
                <Star size={14} />
                Free Key — Free Fire Info
              </a>
              <a className="hero-btn secondary" href="https://freefireapi.cv" target="_blank" rel="noreferrer">
                <ExternalLink size={14} />
                Base URL
              </a>
              <a className="hero-btn try-cta" href="https://freefireapi.cv/TryAllApi" target="_blank" rel="noreferrer" aria-label="Open TryAllApi">
                <Zap size={14} />
                TryAllApi
                <ExternalLink size={12} />
              </a>
            </div>
            <div className="hero-stats">
              {[
                { num: String(API_GROUPS.length), label: 'API Groups' },
                { num: String(totalEndpoints), label: 'Endpoints' },
                { num: String(REGIONS.length), label: 'Regions' },
                { num: '8.0', label: 'Version' },
              ].map(s => (
                <div key={s.label} className="hero-stat">
                  <div className="hero-stat-num">{s.num}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <BaseAuthSection />
          <AllGroupsSection />

          <S1 /><S2 /><S3 /><S4 /><S5 /><S6 /><S7 />
          <S8 /><S9 /><S10 /><S11 /><S12 /><S13 /><S14 />
          <S15 /><S16 /><S17 /><S18 /><S19 /><S20 />

          <RegionsSection />
          <ErrorReferenceSection />
          <ContactSection />
        </div>
      </main>
    </div>
  )
}
