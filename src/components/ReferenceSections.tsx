import {
  Globe, Lock, List, AlertTriangle, Send, ExternalLink, Server, Hash,
} from 'lucide-react'
import {
  REGIONS,
  HTTP_STATUSES,
  ERROR_CODES,
  UID_REGION_GROUP_ERRORS,
  JWT_GROUP_ERRORS,
  GARENA_GROUP_ERRORS,
  MISC_GROUP_ERRORS,
} from '../data/nav'
import type { GroupErrorRow } from '../data/nav'
import { AnimSection, CodeBlock, InlineCode, Coll } from './DocsPrimitives'

function GroupErrorTable({ title, note, rows }: { title: string; note?: string; rows: GroupErrorRow[] }) {
  return (
    <div style={{ marginTop: 14 }}>
      <p className="ep-note" style={{ marginBottom: 6 }}>
        <strong>{title}</strong>
        {note && <> — {note}</>}
      </p>
      <div className="table-wrap">
        <table className="param-table">
          <thead>
            <tr>
              <th>Group</th>
              <th>error_code</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.group ? <span className="p-name">{r.group}</span> : null}</td>
                <td><span className="p-type">{r.errorCode}</span></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{r.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function BaseAuthSection() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s-base">
        <h2 className="sec-heading" id="s-base-h">
          <span className="sec-heading-icon"><Globe size={18} /></span>
          Base URL &amp; Authentication
          <a className="anchor" href="#s-base" aria-label="Link to Base URL & Authentication"><Hash size={14} /></a>
        </h2>

        <div className="table-wrap">
          <table className="param-table">
            <thead>
              <tr>
                <th></th>
                <th>Base URL</th>
                <th style={{ textAlign: 'center' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>New</strong></td>
                <td><InlineCode c="https://freefireapi.cv" /></td>
                <td style={{ textAlign: 'center' }}><span className="status-code status-200">Online</span></td>
              </tr>
              <tr>
                <td><strong>Old</strong></td>
                <td><InlineCode c="https://siambhau69.eu.cc" /></td>
                <td style={{ textAlign: 'center' }}><span className="status-code status-200">Online</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="ep-note" style={{ marginTop: 6 }}>
          Both domains work the same — same endpoints, API keys and responses.
        </p>

        <div className="auth-note">
          <span className="auth-note-icon"><Lock size={16} /></span>
          <div>
            <strong>Every request requires a valid API Key.</strong> Keys are sold individually with per-endpoint access. Contact{' '}
            <a href="https://t.me/SiamBhau" target="_blank" rel="noreferrer"><strong>@SiamBhau</strong></a>{' '}
            to purchase.
          </div>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: 13, margin: '12px 0 6px' }}>
          Add the <InlineCode c="key" /> query parameter to every request:
        </p>
        <CodeBlock>{`https://freefireapi.cv/<group>/<endpoint>?param=VALUE&key=YOUR_KEY`}</CodeBlock>

        <Coll title="Authentication Error Responses (HTTP 403 · KEY_INVALID)">
          <CodeBlock>{`// Missing Key
{
  "error": "API key required. Use ?key=YOUR_KEY | Contact: t.me/SiamBhau",
  "error_code": "KEY_INVALID"
}


// Invalid Key
{
  "error": "Invalid API key. | Contact: t.me/SiamBhau",
  "error_code": "KEY_INVALID"
}


// Inactive Key
{
  "error": "Key is inactive. Contact admin. | Contact: t.me/SiamBhau",
  "error_code": "KEY_INVALID"
}


// Expired Key
{
  "error": "Key expired on 30-06-2025. | Contact: t.me/SiamBhau",
  "error_code": "KEY_INVALID"
}


// No Endpoint Access
{
  "error": "Key has no access to 'bancheck' endpoint. | Contact: t.me/SiamBhau",
  "error_code": "KEY_INVALID"
}`}</CodeBlock>
        </Coll>

        <Coll title="Rate Limit / Quota Responses (HTTP 429 · RATE_LIMITED / QUOTA_EXCEEDED)">
          <CodeBlock>{`// Per-minute limit reached (response also has a Retry-After header)
{
  "error": "rate_limit_exceeded",
  "error_code": "RATE_LIMITED",
  "message": "Request sent too soon or per-minute limit reached for this API key.",
  "period": "minute",
  "limit": 60,
  "used": 60,
  "remaining": 0,
  "retry_after_seconds": 12,
  "minimum_interval_seconds": 1
}


// Daily / monthly quota finished
{
  "error": "key_quota_exceeded",
  "error_code": "QUOTA_EXCEEDED",
  "message": "Daily successful-request quota exhausted for this key.",
  "period": "daily",
  "limit": 1000,
  "used": 1000,
  "remaining": 0
}`}</CodeBlock>
        </Coll>

        <Coll title="Maintenance / IP Ban Responses (HTTP 503 · MAINTENANCE / HTTP 403 · IP_BANNED)">
          <CodeBlock>{`// API is under maintenance (HTTP 503)
{
  "error": "maintenance",
  "error_code": "MAINTENANCE",
  "status": 503,
  "message": "API is currently under maintenance. Please try again later.",
  "reason": "Scheduled maintenance."
}


// IP address is banned (HTTP 403)
{
  "error": "ip_banned",
  "error_code": "IP_BANNED",
  "status": 403,
  "message": "This IP address is permanently banned from using the API."
}`}</CodeBlock>
        </Coll>
      </div>
    </AnimSection>
  )
}

export function AllGroupsSection() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s-groups">
        <h2 className="sec-heading">
          <span className="sec-heading-icon"><List size={18} /></span>
          All API Groups
          <a className="anchor" href="#s-groups" aria-label="Link to All API Groups"><Hash size={14} /></a>
        </h2>
        <CodeBlock>{`GET https://freefireapi.cv/`}</CodeBlock>
        <Coll title="View Full Response (20 Groups)">
          <CodeBlock>{`{
  "API": "Free Fire Centralized API System",
  "Version": "8.0",
  "Total API": 20,
  "Total Endpoints": 45,
  "Owner": "SiamBhau",
  "Telegram": "t.me/SiamBhau",
  "Groups": {
    "Access To JWT"  : "/accesstojwt",
    "Add Item"       : "/additem",
    "Ban Check"      : "/bancheck",
    "Bind Tools"     : "/bind",
    "Banner"         : "/banner",
    "Dynamic Duo"    : "/dynamicduo",
    "EAT To JWT"     : "/eattojwt",
    "Free Fire Info" : "/freefireinfo",       // ← FREE TIER
    "Friends Tools"  : "/friends",
    "Guild Tools"    : "/guild",
    "JWT Decode"     : "/jwttokendecode",
    "JWT Generate"   : "/jwtgenerate",
    "Login History"  : "/loginhistory",
    "Long Bio"       : "/longbio",
    "Name Changer"   : "/namechanger",
    "Outfits"        : "/outfits",
    "Wallet Info"    : "/walletinfo",
    "Wish List"      : "/wish",
    "Craftlands"     : "/craftlands",
    "Pass History"   : "/passhistory"
  }
}`}</CodeBlock>
        </Coll>
      </div>
    </AnimSection>
  )
}

export function RegionsSection() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s-regions">
        <h2 className="sec-heading">
          <span className="sec-heading-icon"><Globe size={18} /></span>
          Supported Regions
          <a className="anchor" href="#s-regions" aria-label="Link to Supported Regions"><Hash size={14} /></a>
        </h2>
        <div className="table-wrap">
          <table className="regions-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Region</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {REGIONS.map(([code, region, loc]) => (
                <tr key={code}>
                  <td><span className="code-cell">{code}</span></td>
                  <td style={{ fontWeight: 500 }}>{region}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{loc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AnimSection>
  )
}

export function ErrorReferenceSection() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s-errors">
        <h2 className="sec-heading">
          <span className="sec-heading-icon"><AlertTriangle size={18} /></span>
          Error Reference
          <a className="anchor" href="#s-errors" aria-label="Link to Error Reference"><Hash size={14} /></a>
        </h2>

        <p className="ep-note" style={{ marginBottom: 10 }}>
          Every error response uses the same shape. Each endpoint group can return its own, more specific <InlineCode c="error" /> message — the <InlineCode c="error_code" /> and HTTP status stay the same.
        </p>

        <CodeBlock>{`{
  "error": "Player not found. Check the UID and Region.",
  "error_code": "NOT_FOUND"
}`}</CodeBlock>

        <div className="desc-block" style={{ marginTop: 12, marginBottom: 10 }}>
          Some errors also carry extra fields, for example <InlineCode c="upstream_status" /> (status returned by the Free Fire / Garena server), <InlineCode c="uid" />, <InlineCode c="region" /> or <InlineCode c="response_text" />.
        </div>

        <div className="desc-block" style={{ marginBottom: 10 }}>
          <strong>Consistent everywhere:</strong> every API error — including key, rate-limit, quota, maintenance and IP-ban errors — now carries <InlineCode c="error" /> <strong>and</strong> <InlineCode c="error_code" />. Older fields such as <InlineCode c="success" />, <InlineCode c="status" />, <InlineCode c="message" /> or <InlineCode c="code" /> are still returned where they existed, so existing bots and sites keep working.
        </div>

        <div className="desc-block" style={{ marginBottom: 16 }}>
          <strong>Real HTTP status:</strong> failed requests of <InlineCode c="/accesstojwt" />, <InlineCode c="/jwtgenerate" />, <InlineCode c="/longbio" /> and <InlineCode c="/guild/join|leave" /> now return a real <InlineCode c="4xx/5xx" /> status instead of <InlineCode c="200" />. Check the status code (or <InlineCode c="error_code" />), not only the <InlineCode c="success" /> field.
        </div>

        <div className="table-wrap" style={{ marginBottom: 14 }}>
          <table className="error-table">
            <thead>
              <tr>
                <th style={{ textAlign: 'center' }}>HTTP Status</th>
                <th>Badge</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {HTTP_STATUSES.map(r => (
                <tr key={r.code}>
                  <td style={{ textAlign: 'center' }}>
                    <span className="code-cell">{r.code}</span>
                  </td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <span className={`status-code ${r.cls}`}>{r.badge}</span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{r.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Coll title="All error_code values">
          <div className="table-wrap">
            <table className="param-table">
              <thead>
                <tr>
                  <th>error_code</th>
                  <th style={{ textAlign: 'center' }}>HTTP</th>
                  <th>Default message</th>
                </tr>
              </thead>
              <tbody>
                {ERROR_CODES.map(e => (
                  <tr key={e.code}>
                    <td><span className="p-name">{e.code}</span></td>
                    <td style={{ textAlign: 'center' }}><span className="p-type">{e.http}</span></td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{e.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Coll>

        <Coll title="Group-wise error messages">
          <p className="ep-note">If a group has no message for a code, the default message above is used.</p>
          <GroupErrorTable
            title="UID + Region groups"
            note='TOKEN_EXPIRED here means "Region account session expired. Please try again in a moment." (our own game account, not your token).'
            rows={UID_REGION_GROUP_ERRORS}
          />
          <GroupErrorTable title="JWT based groups" rows={JWT_GROUP_ERRORS} />
          <GroupErrorTable title="Garena / token / bind groups" rows={GARENA_GROUP_ERRORS} />
          <GroupErrorTable title="Misc groups" rows={MISC_GROUP_ERRORS} />
        </Coll>

        <Coll title="Other error messages">
          <CodeBlock>{`// Unknown endpoint under a group (always JSON now, never an HTML page)
{
  "error": "Endpoint not found. Please check the URL and try again.",
  "error_code": "NOT_FOUND"
}


// UID / Region validation on /banner and /outfits
{
  "error": "Please provide UID.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "UID must be numeric.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', ...]",
  "error_code": "INVALID_PARAMS"
}


// /bind — step is not a number
{
  "error": "step must be a number.",
  "error_code": "INVALID_PARAMS"
}


// Upstream (Free Fire / Garena) mapping — extra field upstream_status is included
{
  "error": "The game server could not process this request. Please check the input or try again later.",
  "error_code": "UPSTREAM_ERROR",
  "upstream_status": 500
}`}</CodeBlock>
          <p className="ep-note" style={{ marginTop: 8 }}>
            Raw exception text is never sent to clients any more (e.g. <InlineCode c="/freefireinfo/refresh" />, <InlineCode c="/longbio" />). The real reason is written to the server log only.
          </p>
        </Coll>
      </div>
    </AnimSection>
  )
}

export function ContactSection() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s-contact">
        <div className="contact-wrap">
          <div className="contact-title">Contact</div>
          <p className="contact-desc">
            <strong>For API keys, pricing, custom endpoints, or any questions — message on Telegram!</strong>
          </p>
          <div className="contact-links">
            <a className="contact-link tg" href="https://telegram.me/SiamBhau" target="_blank" rel="noreferrer">
              <Send size={15} />
              Telegram — @SiamBhau
            </a>
            <a className="contact-link fb" href="https://facebook.com/SiamBhau69" target="_blank" rel="noreferrer">
              <ExternalLink size={15} />
              Facebook — SiamBhau69
            </a>
            <a className="contact-link web" href="https://freefireapi.cv" target="_blank" rel="noreferrer">
              <Server size={15} />
              freefireapi.cv
            </a>
          </div>
          <p className="ep-note" style={{ maxWidth: 620, margin: '0 auto 18px', textAlign: 'center' }}>
            <strong>Get a Free API Key instantly!</strong> Complete quick tasks (GitHub follow + Telegram join) — no need to message anyone!
          </p>
          <div className="resource-links" aria-label="API resources">
            <a href="https://freefireapi.cv/TryAllApi" target="_blank" rel="noreferrer">
              <span><strong>TryAllApi</strong></span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a href="https://freefireapi.cv/GetFreeApiKey" target="_blank" rel="noreferrer">
              <span><strong>GetFreeApiKey</strong></span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a href="https://freefireapi.cv/ApiKeyDetails" target="_blank" rel="noreferrer">
              <span><strong>ApiKeyDetails</strong></span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="copyright">
            &copy; SiamBhau &middot; Free Fire Centralized API &middot; Premium Access Only &middot; Unauthorized resale is prohibited.
          </p>
          <p className="ep-note" style={{ maxWidth: 680, margin: '12px auto 0', textAlign: 'center', fontSize: 12 }}>
            <strong>Disclaimer:</strong> <strong>FreeFireApi</strong> is an independent third-party project. It is <strong>NOT affiliated with, endorsed by, or associated with</strong> Garena, Free Fire, SEA Group, or any related entities. All trademarks and game assets belong to their respective owners.
          </p>
        </div>
      </div>
    </AnimSection>
  )
}
