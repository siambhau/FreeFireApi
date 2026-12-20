import {
  UserCheck, ScrollText, Gift, Wallet, KeyRound, BookOpen,
} from 'lucide-react'
import epAlbumSample from '../../img/epalbum.png'
import bpAlbumSample from '../../img/bpalbum.png'
import {
  AnimSection, CodeBlock, InlineCode, SecH, SecBadges, EpCard, EpLabel, ParamTable, Coll,
} from './DocsPrimitives'

export function S15() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s15">
        <SecH id="s15" num={15} icon={<UserCheck size={18} />} title="Dynamic Duo" />
        <SecBadges group="/dynamicduo" count={1} color="#2CA5E0" />
        <div className="desc-block">
          Fetches a player&apos;s <strong>Dynamic Duo</strong> (special partner) information from Free Fire.
        </div>
        <EpCard method="GET" path="/dynamicduo/dynamicduo" title="Get Dynamic Duo Info">
          <CodeBlock>{`GET /dynamicduo/dynamicduo?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',    type: 'string', required: 'yes', description: 'Free Fire Player UID' },
            { name: 'region', type: 'string', required: 'yes', description: 'Server Region Code (BD, IND, SG…)' },
            { name: 'key',    type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "Player": {
    "Name": "XM—͞SIAMBHAU",
    "UID": "2579249340",
    "Level": 70,
    "Likes": 109962,
    "Region": "BD"
  },
  "DynamicDuo": {
    "Status": "Active",
    "Level": 1,
    "Score": 20,
    "Together": "588 days",
    "Since": "May 04, 2025 at 04:08 PM (BD Time)"
  },
  "Partner": {
    "Name": "࿇Sιαm Bhαυ࿇",
    "UID": "2980557382",
    "Level": 64,
    "Likes": 45173,
    "Region": "BD"
  },
  "Owner": "SiamBhau  t.me/SiamBhau"
}


// Errors
{ "error": "Please provide UID.", "error_code": "INVALID_PARAMS" }

{ "error": "UID must be numeric.", "error_code": "INVALID_PARAMS" }

{ "error": "Please provide REGION.", "error_code": "INVALID_PARAMS" }

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "No Dynamic Duo data found for this player.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Dynamic Duo service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S16() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s16">
        <SecH id="s16" num={16} icon={<ScrollText size={18} />} title="Login History" />
        <SecBadges group="/loginhistory" count={1} color="#dc2626" />
        <div className="desc-block">
          Returns a player&apos;s <strong>full login history</strong> — device model, architecture, login type, and timestamps — via JWT token.
        </div>
        <EpCard method="GET" path="/loginhistory/history" title="Get Login History">
          <CodeBlock>{`GET /loginhistory/history?jwt=YOUR_JWT&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'jwt', type: 'string', required: 'yes', description: 'Free Fire JWT Bearer Token' },
            { name: 'key', type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "loginhistory": {
    "nickname": "SiamBhau",
    "account_id": "2579249340",
    "region": "BD",
    "login_entries": [
      {
        "last_login_timestamp": 1777636197,
        "last_login_time": "2025-04-29 08:29:57",
        "extra": "",
        "device_model": "SM-A305F",
        "device_architecture": "arm64-v8a",
        "login_type": "Usual"
      }
    ]
  },
  "Owner": { "Owner": "SiamBhau", "Telegram": "t.me/SiamBhau" }
}


// Errors
{ "error": "Please provide 'jwt' parameter (your JWT token).", "error_code": "INVALID_PARAMS" }

{
  "error": "Invalid or missing JWT. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED"
}

{
  "error": "Login history service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S17() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s17">
        <SecH id="s17" num={17} icon={<Gift size={18} />} title="Wish List" />
        <SecBadges group="/wish" count={1} color="#FF6B00" />
        <div className="desc-block">
          Retrieves a player&apos;s <strong>in-game Wish List</strong> — item IDs and their release timestamps.
        </div>
        <EpCard method="GET" path="/wish/wishlist" title="Get Player Wish List">
          <CodeBlock>{`GET /wish/wishlist?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',    type: 'string', required: 'yes', description: 'Free Fire Player UID' },
            { name: 'region', type: 'string', required: 'yes', description: 'Server Region Code (BD, IND, SG…)' },
            { name: 'key',    type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "uid": "2579249340",
  "region": "BD",
  "wishlist": [
    { "item_id": 911030141, "release_time": "2024-11-01 12:00:00" },
    { "item_id": 214050892, "release_time": "2024-09-15 08:00:00" }
  ],
  "Owner": { "Owner": "SiamBhau", "Telegram": "t.me/SiamBhau" }
}


// Errors
{ "error": "Please provide UID.", "error_code": "INVALID_PARAMS" }

{ "error": "UID must be numeric.", "error_code": "INVALID_PARAMS" }

{ "error": "Please provide REGION.", "error_code": "INVALID_PARAMS" }

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Invalid UID or Region. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Wishlist service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S18() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s18">
        <SecH id="s18" num={18} icon={<Wallet size={18} />} title="Wallet Info" />
        <SecBadges group="/walletinfo" count={1} color="#16a34a" />
        <div className="desc-block">
          Returns a player&apos;s <strong>in-game wallet</strong> — Coins, Gems, GOP Gems, total top-up history, and paid level.
        </div>
        <EpCard method="GET" path="/walletinfo/wallet" title="Get Wallet Info">
          <CodeBlock>{`GET /walletinfo/wallet?token=YOUR_JWT_OR_ACCESS_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'token', type: 'string', required: 'yes', description: 'Free Fire JWT or Garena Access Token' },
            { name: 'key',   type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "uid": "2579249340",
  "region": "BD",
  "wallet": {
    "account_id": "2579249340",
    "paid_level": 3,
    "coins": 15420,
    "gems": 380,
    "gop_gems": 0,
    "total_topup": 3900,
    "last_topup_time": 1777636197,
    "last_topup_date": "2025-04-29 08:29:57"
  },
  "Owner": { "Owner": "SiamBhau", "Telegram": "t.me/SiamBhau" }
}


// Errors
{ "error": "Please provide token (JWT or Access Token).", "error_code": "INVALID_PARAMS" }

{
  "error": "Token is invalid or expired. Generate a new one and try again.",
  "error_code": "TOKEN_EXPIRED"
}

{
  "error": "Wallet service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}

{
  "error": "Something went wrong on our side. Please try again later.",
  "error_code": "INTERNAL"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S19() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s19">
        <SecH id="s19" num={19} icon={<KeyRound size={18} />} title="JWT Generate" />
        <SecBadges group="/jwtgenerate" count={1} color="#7c3aed" />
        <div className="desc-block">
          Generates a Free Fire <strong>JWT Bearer Token</strong> via UID + Password or Garena Access Token. Faster and lighter than <InlineCode c="/accesstojwt" />.
        </div>
        <EpCard method="GET" path="/jwtgenerate/generate" title="Generate JWT">
          <EpLabel>Method 1: Via UID + Password</EpLabel>
          <CodeBlock>{`GET /jwtgenerate/generate?uid=4147917569&password=8415C426BBE3371DADD82F5B&key=YOUR_KEY`}</CodeBlock>
          <EpLabel>Method 2: Via Access Token</EpLabel>
          <CodeBlock>{`GET /jwtgenerate/generate?access_token=YOUR_ACCESS_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',          type: 'string', required: 'alt', description: 'Free Fire Guest UID' },
            { name: 'password',     type: 'string', required: 'alt', description: 'Account password (hex format)' },
            { name: 'access_token', type: 'string', required: 'alt', description: 'Garena Access Token (alternative)' },
            { name: 'key',          type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <p className="ep-note">
            One auth method required: either <InlineCode c="uid" /> + <InlineCode c="password" /> <strong>or</strong> <InlineCode c="access_token" />.
          </p>
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success — UID/Password
{
  "uid": "4147917569",
  "status": "live",
  "token": "eyJhbGciOiJSUzI1NiIs...",
  "region": "BD",
  "Owner": { "Owner": "SiamBhau", "Telegram": "t.me/SiamBhau" }
}


// Success — Access Token
{
  "uid": "2579249340",
  "status": "valid",
  "token": "eyJhbGciOiJSUzI1NiIs...",
  "region": "BD",
  "Owner": { "Owner": "SiamBhau", "Telegram": "t.me/SiamBhau" }
}


// Errors
// Wrong UID / password (HTTP 400)
{
  "error": "Wrong UID or Password. Please check and try again.",
  "error_code": "FORBIDDEN",
  "uid": "4147917569",
  "status": "invalid",
  "message": "Wrong UID or Password. Please check and try again.",
  "credit": "@SiamBhau"
}

{ "error": "Please provide uid and password (or access_token).", "error_code": "INVALID_PARAMS" }

// access_token invalid (HTTP 400)
{
  "error": "AccessToken invalid.",
  "error_code": "TOKEN_EXPIRED",
  "uid": null,
  "status": "invalid",
  "message": "AccessToken invalid."
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S20() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s20">
        <SecH id="s20" num={20} icon={<BookOpen size={18} />} title="Pass History" />
        <SecBadges group="/passhistory" count={5} color="#FF6B00" />
        <div className="desc-block">
          A player&apos;s complete <strong>Elite Pass</strong> and <strong>Booyah Pass</strong> history — as clean JSON, or as a ready-to-share <strong>album image</strong> of every pass badge the account owns.
        </div>

        <div className="table-wrap" style={{ marginBottom: 16 }}>
          <table className="param-table">
            <thead>
              <tr><th>Pass</th><th>Numbering</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Elite Pass (EP)</strong></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 13 }}><InlineCode c="Season 1 – 55" /></td>
              </tr>
              <tr>
                <td><strong>Booyah Pass (BP)</strong></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 13 }}><InlineCode c="No. 1, 2, 3 …" /> (continues after the last Elite Pass)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <EpCard id="ep-pass-history" method="GET" path="/passhistory/history" title="EP + BP History">
          <CodeBlock>{`GET /passhistory/history?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',    type: 'string', required: 'yes', description: 'Free Fire Player UID (digits only)' },
            { name: 'region', type: 'string', required: 'yes', description: 'Server Region (BD, IND, SG…)' },
            { name: 'key',    type: 'string', required: 'yes', description: 'API key with passhistory access' },
          ]} />
          <Coll title="Success Response">
            <CodeBlock>{`{
  "Account": {
    "AccountUid": "2579249340",
    "AccountName": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "AccountLevel": 70,
    "AccountLike": 109962,
    "CurrentSeasonBadges": 64
  },
  "Summary": {
    "BooyahPass": {
      "Total": 44,
      "Premium": 6,
      "Normal": 38,
      "TotalBadges": 5800
    },
    "ElitePass": {
      "Total": 21,
      "Premium": 1,
      "Normal": 20,
      "TotalBadges": 4116
    },
    "CurrentSeasonBadges": 64,
    "TotalBadges": 9980
  },
  "BooyahPass": [
    {
      "No": 47,
      "EventId": 102,
      "Pass": "Premium",
      "Badges": 142,
      "MaxLevel": 100,
      "Theme": "Scorpio26"
    },
    {
      "No": 46,
      "EventId": 101,
      "Pass": "Premium",
      "Badges": 150,
      "MaxLevel": 100,
      "Theme": "Owlranger"
    },
    {
      "No": 45,
      "EventId": 100,
      "BadgeName": "Mystery Badge",
      "Pass": "Premium",
      "Badges": 190,
      "MaxLevel": 100,
      "Theme": "Virgo26"
    }
  ],
  "ElitePass": [
    {
      "Season": 53,
      "BadgeName": "Jutsu Elemental Badge",
      "Pass": "Normal",
      "Badges": 1
    },
    {
      "Season": 49,
      "BadgeName": "Swordsoul Reality Badge",
      "Pass": "Normal",
      "Badges": 151
    },
    {
      "Season": 41,
      "BadgeName": "Mesmerizing Nights Badge",
      "Pass": "Premium",
      "Badges": 384
    }
  ],
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
            <p className="ep-note">
              Both lists are sorted <strong>newest first</strong>. Empty values are left out of each entry. If the account has no old pass, a <InlineCode c='"Note"' /> field is added instead.
            </p>
          </Coll>
          <Coll title="Error Responses">
            <CodeBlock>{`{ "error": "Please provide a valid UID.", "error_code": "INVALID_PARAMS" }

{ "error": "Please provide REGION.", "error_code": "INVALID_PARAMS" }

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Invalid or missing parameters. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Requested data was not found.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Free Fire server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/passhistory/ep" title="Elite Pass Only">
          <CodeBlock>{`GET /passhistory/ep?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <p className="ep-note">
            Same parameters as <a href="#ep-pass-history"><InlineCode c="/history" /></a>. The response keeps only the <InlineCode c="ElitePass" /> list and its summary.
          </p>
          <Coll title="Success Response">
            <CodeBlock>{`{
  "Account": {
    "AccountUid": "2579249340",
    "AccountName": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "AccountLevel": 70,
    "AccountLike": 109962,
    "CurrentSeasonBadges": 64
  },
  "Summary": {
    "ElitePass": {
      "Total": 21,
      "Premium": 1,
      "Normal": 20,
      "TotalBadges": 4116
    },
    "TotalBadges": 4116
  },
  "ElitePass": [
    {
      "Season": 53,
      "BadgeName": "Jutsu Elemental Badge",
      "Pass": "Normal",
      "Badges": 1
    },
    {
      "Season": 49,
      "BadgeName": "Swordsoul Reality Badge",
      "Pass": "Normal",
      "Badges": 151
    },
    {
      "Season": 41,
      "BadgeName": "Mesmerizing Nights Badge",
      "Pass": "Premium",
      "Badges": 384
    }
  ],
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/passhistory/bp" title="Booyah Pass Only">
          <CodeBlock>{`GET /passhistory/bp?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <p className="ep-note">
            Same parameters as <a href="#ep-pass-history"><InlineCode c="/history" /></a>. The response keeps only the <InlineCode c="BooyahPass" /> list and its summary (including <InlineCode c="CurrentSeasonBadges" />).
          </p>
          <Coll title="Success Response">
            <CodeBlock>{`{
  "Account": {
    "AccountUid": "2579249340",
    "AccountName": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "AccountLevel": 70,
    "AccountLike": 109962,
    "CurrentSeasonBadges": 64
  },
  "Summary": {
    "BooyahPass": {
      "Total": 44,
      "Premium": 6,
      "Normal": 38,
      "TotalBadges": 5800
    },
    "CurrentSeasonBadges": 64,
    "TotalBadges": 5864
  },
  "BooyahPass": [
    {
      "No": 47,
      "EventId": 102,
      "Pass": "Premium",
      "Badges": 142,
      "MaxLevel": 100,
      "Theme": "Scorpio26"
    },
    {
      "No": 45,
      "EventId": 100,
      "BadgeName": "Mystery Badge",
      "Pass": "Premium",
      "Badges": 190,
      "MaxLevel": 100,
      "Theme": "Virgo26"
    },
    {
      "No": 44,
      "EventId": 99,
      "Pass": "Normal",
      "Badges": 133,
      "MaxLevel": 100,
      "Theme": "Apple GR"
    }
  ],
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/passhistory/epalbum" title="Elite Pass Album Image">
          <div className="desc-block" style={{ margin: 0 }}>
            Renders <strong>every Elite Pass badge</strong> the account owns as one album picture. Rows grow automatically — 7 badges per row.
          </div>
          <CodeBlock>{`GET /passhistory/epalbum?uid=2579249340&region=BD&key=YOUR_KEY
GET /passhistory/epalbum?uid=2579249340&region=BD&format=webp&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'uid',    type: 'string', required: 'yes', values: '—', default: '—',   description: 'Free Fire Player UID (digits only)' },
            { name: 'region', type: 'string', required: 'no',  values: '—', default: 'BD',  description: 'Server Region' },
            { name: 'format', type: 'string', required: 'no',  values: '—', default: 'png', description: 'png, jpg or webp' },
            { name: 'key',    type: 'string', required: 'yes', values: '—', default: '—',   description: 'API key with passhistory access' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`HTTP 200 OK
Content-Type: image/png        (image/jpeg or image/webp when format is set)

[Image — Elite Pass album with player banner, totals and every EP badge]`}</CodeBlock>
            <p className="ep-note">Returns a direct image. Use as <InlineCode c={'<img src="API_URL">'} />.</p>
            <CodeBlock>{`{ "error": "Please provide a valid UID.", "error_code": "INVALID_PARAMS" }

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Invalid or missing parameters. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Requested data was not found.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Free Fire server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
          <figure className="sample-figure">
            <figcaption><span>Example image response</span><span className="sample-label">EP Album</span></figcaption>
            <img src={epAlbumSample} alt="Example image returned by the EP Album API" />
          </figure>
        </EpCard>

        <EpCard method="GET" path="/passhistory/bpalbum" title="Booyah Pass Album Image">
          <div className="desc-block" style={{ margin: 0 }}>
            Renders <strong>every Booyah Pass badge</strong> the account owns as one album picture — 7 badges per row, rows grow automatically.
          </div>
          <CodeBlock>{`GET /passhistory/bpalbum?uid=2579249340&region=BD&key=YOUR_KEY
GET /passhistory/bpalbum?uid=2579249340&region=BD&current=Normal&format=jpg&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'uid',     type: 'string', required: 'yes', values: '—', default: '—',       description: 'Free Fire Player UID (digits only)' },
            { name: 'region',  type: 'string', required: 'no',  values: '—', default: 'BD',      description: 'Server Region' },
            { name: 'format',  type: 'string', required: 'no',  values: '—', default: 'png',     description: 'png, jpg or webp' },
            { name: 'current', type: 'string', required: 'no',  values: '—', default: 'Premium', description: 'Premium or Normal — how the current season badge is shown' },
            { name: 'key',     type: 'string', required: 'yes', values: '—', default: '—',       description: 'API key with passhistory access' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`HTTP 200 OK
Content-Type: image/png        (image/jpeg or image/webp when format is set)

[Image — Booyah Pass album with player banner, totals and every BP badge]`}</CodeBlock>
            <p className="ep-note">Returns a direct image. Use as <InlineCode c={'<img src="API_URL">'} />.</p>
            <CodeBlock>{`{ "error": "Please provide a valid UID.", "error_code": "INVALID_PARAMS" }

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Invalid or missing parameters. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Requested data was not found.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Free Fire server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
          <figure className="sample-figure">
            <figcaption><span>Example image response</span><span className="sample-label">BP Album</span></figcaption>
            <img src={bpAlbumSample} alt="Example image returned by the BP Album API" />
          </figure>
        </EpCard>
      </div>
    </AnimSection>
  )
}
