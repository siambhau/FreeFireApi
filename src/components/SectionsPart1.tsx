import {
  Key, Shirt, Ban, Link2, ImageIcon, Ticket, User,
} from 'lucide-react'
import bannerSample from '../../img/banner.png'
import {
  AnimSection, CodeBlock, InlineCode, SecH, SecBadges, EpCard, EpLabel, ParamTable, Coll,
} from './DocsPrimitives'

export function S1() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s1">
        <SecH id="s1" num={1} icon={<Key size={18} />} title="Access To JWT" />
        <SecBadges group="/accesstojwt" count={2} color="#7c3aed" />
        <div className="desc-block">
          Generates a Free Fire <strong>JWT Bearer Token</strong> from a Garena Access Token, UID/Password combo, or in bulk.
        </div>

        <EpCard method="GET" path="/accesstojwt/token" title="JWT Token Generate">
          <EpLabel>Method 1: Via Access Token</EpLabel>
          <CodeBlock>{`GET /accesstojwt/token?access_token=YOUR_ACCESS_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'access_token', type: 'string', required: 'yes', description: 'Garena OAuth Access Token' },
            { name: 'key',          type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <EpLabel>Method 2: Via UID + Password</EpLabel>
          <CodeBlock>{`GET /accesstojwt/token?uid=4147917569&password=8415C426BBE3371DADD82F5B&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',      type: 'string', required: 'yes', description: 'Free Fire Guest UID' },
            { name: 'password', type: 'string', required: 'yes', description: 'Account Password (hex format)' },
            { name: 'key',      type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Access-Token Method
{
  "success": true,
  "region": "BD",
  "status": "1",
  "BearerAuth": "eyJhbGciOiJSUzI1NiIs...",
  "uid": "2579249340",
  "open_id": "abc123def456",
  "platform_type": 4
}


// UID+Password Method
{
  "region": "BD",
  "status": "1",
  "token": "eyJ...JWT...",
  "token_access": "eyJ...AccessToken...",
  "uid": "4147917569"
}


// Errors — access_token failed (HTTP 401, error_code TOKEN_EXPIRED)
// "error" / "message" carry Garena's reason: AccessToken invalid. / Account registered on another platform / OpenID invalid.
{
  "error": "AccessToken invalid.",
  "error_code": "TOKEN_EXPIRED",
  "success": false,
  "message": "AccessToken invalid."
}

{
  "error": "Account registered on another platform",
  "error_code": "TOKEN_EXPIRED",
  "success": false,
  "message": "Account registered on another platform"
}

{
  "error": "OpenID invalid.",
  "error_code": "TOKEN_EXPIRED",
  "success": false,
  "message": "OpenID invalid."
}


// Errors — wrong UID / password (HTTP 403, error_code FORBIDDEN)
{
  "error": "Wrong UID or Password, or the account is unregistered or banned.",
  "error_code": "FORBIDDEN",
  "success": false,
  "message": "Wrong UID or Password, or the account is unregistered or banned."
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/accesstojwt/get_jwt" title="Return JWT Only">
          <CodeBlock>{`GET /accesstojwt/get_jwt?access_token=YOUR_ACCESS_TOKEN&key=YOUR_KEY
GET /accesstojwt/get_jwt?guest_uid=UID&guest_password=PASSWORD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'access_token',   type: 'string', required: 'alt', description: 'Garena Access Token' },
            { name: 'guest_uid',      type: 'string', required: 'alt', description: 'Guest UID (alternative auth)' },
            { name: 'guest_password', type: 'string', required: 'alt', description: 'Guest Password (used with guest_uid)' },
            { name: 'key',            type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "success": true,
  "BearerAuth": "eyJhbGciOiJSUzI1NiIs..."
}


// Errors (HTTP 400)
{
  "error": "AccessToken invalid.",
  "error_code": "TOKEN_EXPIRED",
  "success": false,
  "message": "AccessToken invalid."
}

{
  "error": "Wrong UID or Password. Please check and try again.",
  "error_code": "FORBIDDEN",
  "detail": "unregistered or banned account.",
  "success": false,
  "message": "Wrong UID or Password. Please check and try again."
}

{
  "error": "missing access_token (or guest_uid + guest_password)",
  "error_code": "INVALID_PARAMS",
  "success": false,
  "message": "missing access_token (or guest_uid + guest_password)"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S2() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s2">
        <SecH id="s2" num={2} icon={<Shirt size={18} />} title="Add Item" />
        <SecBadges group="/additem" count={1} color="#7c3aed" />
        <div className="desc-block">
          Equips items on a Free Fire account (outfit, gun skin, vehicle skin, vault items, etc.).
        </div>
        <EpCard method="GET" path="/additem/additem" title="Equip Item">
          <CodeBlock>{`GET /additem/additem?items=211050001,214050001,208050001&jwt=YOUR_JWT&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'items', type: 'string', required: 'yes', description: 'Comma-separated item IDs' },
            { name: 'jwt',   type: 'string', required: 'yes', description: 'Free Fire JWT Bearer Token' },
            { name: 'key',   type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "message": "Items added successfully!",
  "items_count": 3,
  "items": [
    211050001,
    214050001,
    208050001
  ]
}


// Errors
{
  "status": "error",
  "message": "Missing 'items' parameter. Use: /additem?items=ID1,ID2&jwt=JWT"
}

{
  "status": "error",
  "message": "Missing 'jwt' parameter."
}

{
  "status": "error",
  "message": "Invalid item IDs. Provide comma-separated numbers."
}

{
  "error": "Invalid items format or JWT. Please check and try again.",
  "error_code": "INVALID_PARAMS",
  "upstream_status": 400
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "upstream_status": 401
}

{
  "error": "Item service is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN",
  "upstream_status": 503
}

{
  "error": "Free Fire server took too long to respond. Please try again.",
  "error_code": "TIMEOUT"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S3() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s3">
        <SecH id="s3" num={3} icon={<Ban size={18} />} title="Ban Check" />
        <SecBadges group="/bancheck" count={1} color="#dc2626" />
        <div className="desc-block">Checks the ban status of a Free Fire player by UID.</div>
        <EpCard method="GET" path="/bancheck/bancheck" title="Check Ban Status">
          <CodeBlock>{`GET /bancheck/bancheck?uid=2579249340&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid', type: 'string', required: 'yes', description: 'Free Fire Player UID' },
            { name: 'key', type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Not Banned
{
  "Account": {
    "AccountUid": "2579249340",
    "AccountName": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "AccountRegion": "BD",
    "AccountLevel": 70
  },
  "BanInfo": {
    "BanStatus": "NOT BANNED"
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}


// Banned
{
  "Account": {
    "AccountUid": "2579249340",
    "AccountName": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "AccountRegion": "BD",
    "AccountLevel": 78
  },
  "BanInfo": {
    "BanStatus": "BANNED",
    "IsBanned": true,
    "BanDuration": "Permanent",
    "BanStartTime": "2026-11-18T02:32:39+00:00",
    "BannedSince": "1 Month 2 Days 15 hours 46 minutes 53 seconds."
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}


// Errors
{
  "error": "UID parameter is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Account not found for this UID.",
  "error_code": "NOT_FOUND"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S4() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s4">
        <SecH id="s4" num={4} icon={<Link2 size={18} />} title="Bind Tools" />
        <SecBadges group="/bind" count={7} color="#2461c7" />
        <div className="desc-block">
          Complete bind toolkit — view bind info, add or change a bound email, unbind or cancel a bind request, view linked platforms, or revoke an access token.
        </div>

        <EpCard method="GET" path="/bind/bind_info" title="View Email Bind Info">
          <CodeBlock>{`GET /bind/bind_info?access_token=YOUR_ACCESS_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'access_token', type: 'string', required: 'yes', description: 'Garena OAuth Access Token' },
            { name: 'key',          type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Email Confirmed
{
  "status": "success",
  "status_code": 200,
  "data": {
    "current_email": "s**********@g****.com",
    "pending_email": "",
    "countdown_seconds": 0,
    "countdown_human": "0",
    "raw_response": {
      "email": "s**********@g****.com",
      "email_to_be": "",
      "request_exec_countdown": 0
    }
  },
  "summary": "Email confirmed: s**********@g****.com"
}


// Pending Confirmation
{
  "status": "success",
  "status_code": 200,
  "data": {
    "current_email": "",
    "pending_email": "newmail@gmail.com",
    "countdown_seconds": 86400,
    "countdown_human": "1 Day 0 Hour 0 Min 0 Sec"
  },
  "summary": "Pending email confirmation: newmail@gmail.com - Confirms in: 1 Day 0 Hour 0 Min 0 Sec"
}


// No Email Set
{
  "status": "success",
  "data": {
    "current_email": "",
    "pending_email": ""
  },
  "summary": "No recovery email set"
}


// Errors
{
  "status": "error",
  "error": "access_token parameter is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Access token is invalid or expired. Please login again and get a new one.",
  "error_code": "TOKEN_EXPIRED",
  "upstream_status": 401
}

{
  "error": "Garena server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN",
  "upstream_status": 503
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="POST" path="/bind/addbind" title="Bind a New Email (3-Step OTP Flow)">
          <div className="desc-block" style={{ margin: 0 }}>
            Use an API key with <InlineCode c="bindemail" /> access. <InlineCode c="GET /bind/addbind" /> returns endpoint instructions; <InlineCode c="POST" /> runs the selected step.
          </div>
          <CodeBlock>{`POST /bind/addbind?key=YOUR_KEY
Content-Type: application/json`}</CodeBlock>
          <div className="table-wrap">
            <table className="param-table">
              <thead><tr><th style={{ textAlign: 'center' }}>Step</th><th>Required Body</th><th>Returns</th></tr></thead>
              <tbody>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">1</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, email, step:1</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>OTP sent to the new email</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">2</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, email, otp, step:2</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>verifier_token</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">3</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, email, verifier_token, security_code, step:3</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>Email bind request created</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock>{`// Step 1 example
{
  "access_token": "YOUR_TOKEN",
  "email": "new@gmail.com",
  "step": 1
}

// Step 2 example
{
  "access_token": "YOUR_TOKEN",
  "email": "new@gmail.com",
  "otp": "123456",
  "step": 2
}

// Step 3 example
{
  "access_token": "YOUR_TOKEN",
  "email": "new@gmail.com",
  "verifier_token": "FROM_STEP_2",
  "security_code": "123456",
  "step": 3
}`}</CodeBlock>
        </EpCard>

        <EpCard method="POST" path="/bind/changebind" title="Change Bound Email (5-Step OTP Flow)">
          <div className="desc-block" style={{ margin: 0 }}>
            Changes a Garena account&apos;s bound email — fully automated, requires OTP from old &amp; new email.
          </div>
          <CodeBlock>{`POST /bind/changebind?key=YOUR_KEY
Content-Type: application/json`}</CodeBlock>
          <div className="table-wrap">
            <table className="param-table">
              <thead><tr><th style={{ textAlign: 'center' }}>Step</th><th>Required Body</th><th>Returns</th></tr></thead>
              <tbody>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">1</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, old_email, step:1</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>OTP sent to <strong>old</strong> email</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">2</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, old_email, otp_old, step:2</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>identity_token</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">3</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, new_email, step:3</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>OTP sent to <strong>new</strong> email</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">4</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, new_email, otp_new, step:4</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>verifier_token</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">5</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, new_email, identity_token, verifier_token, step:5</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>Email change submitted</td></tr>
              </tbody>
            </table>
          </div>
          <Coll title="Step-by-Step Examples">
            <CodeBlock>{`// Step 1 — Send OTP to old email
{
  "access_token": "YOUR_TOKEN",
  "old_email": "old@gmail.com",
  "step": 1
}


// Step 2 — Verify old OTP
{
  "access_token": "YOUR_TOKEN",
  "old_email": "old@gmail.com",
  "otp_old": "123456",
  "step": 2
}


// Step 3 — Send OTP to new email
{
  "access_token": "YOUR_TOKEN",
  "new_email": "new@gmail.com",
  "step": 3
}


// Step 4 — Verify new OTP
{
  "access_token": "YOUR_TOKEN",
  "new_email": "new@gmail.com",
  "otp_new": "654321",
  "step": 4
}


// Step 5 — Confirm change
{
  "access_token": "YOUR_TOKEN",
  "new_email": "new@gmail.com",
  "identity_token": "FROM_STEP_2",
  "verifier_token": "FROM_STEP_4",
  "step": 5
}`}</CodeBlock>
          </Coll>
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Step success (typical)
{
  "success": true,
  "step": 1,
  "message": "OTP sent to old@gmail.com",
  "next": "Call step 2 with otp_old",
  "raw": {...}
}


// Step 5 final success
{
  "success": true,
  "step": 5,
  "message": "Email change request submitted successfully!"
}


// Errors
{
  "success": false,
  "error": "access_token is required",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "step is required (1-5)",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "old_email and otp_old required for step 2",
  "error_code": "INVALID_PARAMS"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="POST" path="/bind/unbind" title="Unbind Email (3-Step Flow)">
          <CodeBlock>{`POST /bind/unbind?key=YOUR_KEY
Content-Type: application/json`}</CodeBlock>
          <div className="table-wrap">
            <table className="param-table">
              <thead><tr><th style={{ textAlign: 'center' }}>Step</th><th>Required Body</th><th>Returns</th></tr></thead>
              <tbody>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">1</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, email, step:1</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>OTP sent to email</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">2</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, email, otp, step:2</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>identity_token</td></tr>
                <tr><td style={{ textAlign: 'center' }}><span className="p-name">3</span></td><td style={{ fontSize: 12, fontFamily: 'var(--mono)' }}>access_token, identity_token, step:3</td><td style={{ fontSize: 12, color: 'var(--text-muted)' }}>Unbind submitted</td></tr>
              </tbody>
            </table>
          </div>
          <Coll title="Step-by-Step Examples">
            <CodeBlock>{`// Step 1
{
  "access_token": "YOUR_TOKEN",
  "email": "bound@gmail.com",
  "step": 1
}


// Step 2
{
  "access_token": "YOUR_TOKEN",
  "email": "bound@gmail.com",
  "otp": "123456",
  "step": 2
}


// Step 3
{
  "access_token": "YOUR_TOKEN",
  "identity_token": "FROM_STEP_2",
  "step": 3
}`}</CodeBlock>
          </Coll>
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Final success
{
  "success": true,
  "step": 3,
  "message": "Unbind request created successfully!"
}


// Errors
{
  "success": false,
  "error": "step must be 1 to 3",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "email and otp required for step 2",
  "error_code": "INVALID_PARAMS"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="POST" path="/bind/cancelbind" title="Cancel Pending Bind Request">
          <CodeBlock>{`POST /bind/cancelbind?key=YOUR_KEY
Content-Type: application/json

{ "access_token": "YOUR_TOKEN" }`}</CodeBlock>
          <ParamTable colLabel="Body Field" params={[
            { name: 'access_token', type: 'string', required: 'yes', description: 'Garena Access Token' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "success": true,
  "message": "Bind cancelled successfully!",
  "raw": {...}
}


// Errors
{
  "success": false,
  "error": "access_token is required",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "message": "Cancel failed"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/bind/platform_info" title="View Bound Platforms">
          <CodeBlock>{`GET /bind/platform_info?access_token=YOUR_ACCESS_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'access_token', type: 'string', required: 'yes', description: 'Garena OAuth Access Token' },
            { name: 'key',          type: 'string', required: 'yes', description: 'API key with bind access' },
          ]} />
          <p className="ep-note">Returns the platforms currently bound to the account and the platforms available to bind.</p>
          <CodeBlock>{`{
  "success": true,
  "bounded_accounts": [
    { "id": 4, "platform": "Guest" }
  ],
  "available_platforms": [
    { "id": 8, "platform": "Google" }
  ]
}`}</CodeBlock>
          <Coll title="Error Responses">
            <CodeBlock>{`{
  "success": false,
  "error": "access_token is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Access token is invalid or expired. Please login again and get a new one.",
  "error_code": "TOKEN_EXPIRED",
  "upstream_status": 401
}

{
  "error": "Garena server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN",
  "upstream_status": 503
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/bind/revoke" title="Revoke Access Token">
          <CodeBlock>{`GET /bind/revoke?access_token=YOUR_ACCESS_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'access_token', type: 'string', required: 'yes', description: 'Garena OAuth Access Token' },
            { name: 'key',          type: 'string', required: 'yes', description: 'API key with revoke access' },
          ]} />
          <CodeBlock>{`{
  "success": true,
  "message": "Access token revoked successfully (account logged out)",
  "player": {
    "nickname": "PlayerName",
    "account_id": "2579249340",
    "region": "BD"
  }
}`}</CodeBlock>
          <Coll title="Error Responses">
            <CodeBlock>{`{
  "success": false,
  "error": "access_token is required",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "Token is already invalid, expired, or revoked",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Access token is invalid or expired. Please login again and get a new one.",
  "error_code": "TOKEN_EXPIRED"
}

{
  "error": "Garena server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S5() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s5">
        <SecH id="s5" num={5} icon={<ImageIcon size={18} />} title="Banner" />
        <SecBadges group="/banner" count={1} color="#FF6B00" />
        <div className="desc-block">
          Generates a Free Fire <strong>player profile banner</strong> as a PNG image — Avatar, Banner, Guild Name, Level.
        </div>
        <EpCard method="GET" path="/banner/profile" title="Generate Profile Banner">
          <CodeBlock>{`GET /banner/profile?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'uid',    type: 'string', required: 'yes', values: '—', default: '—',  description: 'Free Fire Player UID' },
            { name: 'region', type: 'string', required: 'no',  values: '—', default: 'BD', description: 'Server Region Code' },
            { name: 'key',    type: 'string', required: 'yes', values: '—', default: '—',  description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`HTTP 200 OK
Content-Type: image/png
Cache-Control: public, max-age=300

[PNG Binary Image — Player Banner with Avatar + Name + Guild + Level]`}</CodeBlock>
            <p className="ep-note">Returns a direct PNG. Use in browser URL or <InlineCode c={'<img src="...">'} />.</p>
            <CodeBlock>{`// Errors
{
  "error": "Please provide UID.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "UID must be numeric.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Player not found, so the banner could not be created.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Could not fetch profile data for the banner right now.",
  "error_code": "SERVER_DOWN"
}

{
  "error": "Banner could not be generated. Please try again.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
          </Coll>
          <figure className="sample-figure">
            <figcaption><span>Example image response</span><span className="sample-label">Demo sample</span></figcaption>
            <img src={bannerSample} alt="Example image returned by the Banner API" />
          </figure>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S6() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s6">
        <SecH id="s6" num={6} icon={<Ticket size={18} />} title="EAT To JWT" />
        <SecBadges group="/eattojwt" count={1} color="#16a34a" />
        <div className="desc-block">
          Decodes a Free Fire <strong>EAT (External Access Token)</strong> to extract account info and Garena Access Token.
        </div>
        <EpCard method="GET" path="/eattojwt/eat" title="EAT Token Decode">
          <CodeBlock>{`GET /eattojwt/eat?eat_token=YOUR_EAT_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'eat_token', type: 'string', required: 'yes', description: 'Free Fire EAT Token' },
            { name: 'key',       type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "account_id": "2579249340",
  "account_nickname": "SiamBhau",
  "open_id": "abc123def456ghi789jkl012",
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "region": "BD"
}


// Errors
{
  "error": "eat_token parameter is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "EAT token is invalid or expired. Please get a new one.",
  "error_code": "TOKEN_EXPIRED"
}

{
  "error": "Login server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S7() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s7">
        <SecH id="s7" num={7} icon={<User size={18} />} title="Free Fire Info" />
        <SecBadges group="/freefireinfo" count={5} color="#16a34a" free />
        <div className="desc-block">
          <strong>This group is FREE</strong> — request a complimentary key on Telegram. Complete profile info and game stats for Free Fire accounts.
        </div>

        <EpCard method="GET" path="/freefireinfo/bhau" title="Full Player Profile">
          <CodeBlock>{`GET /freefireinfo/bhau?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',    type: 'string', required: 'yes', description: 'Free Fire Player UID' },
            { name: 'region', type: 'string', required: 'yes', description: 'Server Region (BD, IND, SG…)' },
            { name: 'key',    type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Full Success Response">
            <CodeBlock>{`{
  "basicInfo": {
    "accountId": "2579249340",
    "accountType": 1,
    "nickname": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "region": "BD",
    "level": 70,
    "exp": 2799373,
    "bannerId": 901000009,
    "headPic": 902028017,
    "rank": 327,
    "rankingPoints": 7552,
    "hasElitePass": true,
    "badgeCnt": 108,
    "badgeId": 1001000103,
    "seasonId": 54,
    "liked": 111752,
    "lastLoginAt": "1797755834",
    "csRank": 322,
    "csRankingPoints": 125,
    "weaponSkinShows": [907101403, 912037001],
    "pinId": 910000009,
    "maxRank": 327,
    "csMaxRank": 322,
    "accountPrefers": {

    },
    "createAt": "1606659627",
    "title": 904090015,
    "externalIconInfo": {
      "status": "ExternalIconStatus_NOT_IN_USE",
      "showType": "ExternalIconShowType_FRIEND"
    },
    "releaseVersion": "OB56",
    "showBrRank": true,
    "showCsRank": true,
    "socialHighLightsWithBasicInfo": {

    },
    "primeInfo": {
      "primeLevel": 4
    }
  },
  "profileInfo": {
    "avatarId": 102000007,
    "skinColor": 50,
    "clothes": [203043040, 211000303, 211035049, 204040042, 214000022, 205000051],
    "equipedSkills": [16, 5801, 8, 1, 16, 706, 8, 2, 16, 4306, 8, 3, 16, 5301],
    "isSelected": true,
    "isSelectedAwaken": true,
    "isMarkedStar": true
  },
  "clanBasicInfo": {
    "clanId": "3051569356",
    "clanName": "TEAMㅤX-MᎧD",
    "captainId": "4938515167",
    "clanLevel": 7,
    "capacity": 55,
    "memberNum": 52
  },
  "petInfo": {
    "id": 1300000001,
    "name": "Siam",
    "level": 6,
    "exp": 3007,
    "isSelected": true,
    "skinId": 1310000004,
    "selectedSkillId": 1315000012,
    "isMarkedStar": true
  },
  "socialInfo": {
    "accountId": "2579249340",
    "gender": "Gender_MALE",
    "language": "Language_EN",
    "timeActive": "TimeActive_MORNING",
    "modePrefer": "ModePrefer_ENTERTAINMENT",
    "signature": "ওই ছেলে বন্ধু হবি,খুব ভালোবাসবো।",
    "rankShow": "RankShow_BR"
  },
  "diamondCostRes": {
    "diamondCost": 390
  },
  "creditScoreInfo": {
    "creditScore": 98,
    "periodicSummaryEndTime": "1797525091"
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
          </Coll>
          <Coll title="Error Responses">
            <CodeBlock>{`{
  "error": "Please provide UID.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Please provide REGION.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Invalid UID or Region. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Player not found. Check the UID and Region.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Region account session expired. Please try again in a moment.",
  "error_code": "TOKEN_EXPIRED"
}

{
  "error": "Free Fire player data service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}

{
  "error": "Could not read player data. Please try again.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/freefireinfo/stats" title="Player Game Stats">
          <CodeBlock>{`GET /freefireinfo/stats?uid=2579249340&region=BD&key=YOUR_KEY
GET /freefireinfo/stats?uid=2579249340&region=BD&gamemode=br&matchmode=RANKED&key=YOUR_KEY
GET /freefireinfo/stats?uid=2579249340&region=BD&gamemode=cs&matchmode=RANKED&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'uid',       type: 'string', required: 'yes', values: '—',                     default: '—',      description: 'Free Fire Player UID' },
            { name: 'region',    type: 'string', required: 'yes', values: 'Region codes',          default: '—',      description: 'Server Region' },
            { name: 'gamemode',  type: 'string', required: 'no',  values: 'br, cs',                default: 'br',     description: 'Battle Royale or Clash Squad' },
            { name: 'matchmode', type: 'string', required: 'no',  values: 'CAREER, NORMAL, RANKED', default: 'CAREER', description: 'Match type' },
            { name: 'key',       type: 'string', required: 'yes', values: '—',                     default: '—',      description: 'Your API Key' },
          ]} />
          <Coll title="BR / CS Stats Responses">
            <CodeBlock>{`// BR Career
{
  "success": true,
  "uid": "2579249340",
  "region": "BD",
  "gamemode": "br",
  "matchmode": "CAREER",
  "stats": {
    "solostats": {
      "accountid": "2579249340",
      "gamesplayed": 2337,
      "wins": 119,
      "kills": 3007,
      "detailedstats": {
        "deaths": 2218,
        "topntimes": 829,
        "distancetravelled": 8168161,
        "survivaltime": 1101838,
        "highestkills": 31,
        "damage": 1086995,
        "roadkills": 9,
        "headshots": 1152,
        "headshotkills": 544,
        "pickups": 122802
      }
    },
    "duostats": {
      "accountid": "2579249340",
      "gamesplayed": 406,
      "wins": 23,
      "kills": 622,
      "detailedstats": {
        "deaths": 383,
        "topntimes": 88,
        "distancetravelled": 1475265,
        "survivaltime": 176849,
        "revives": 37,
        "highestkills": 26,
        "damage": 292503,
        "roadkills": 1,
        "headshots": 242,
        "headshotkills": 77,
        "knockdown": 626,
        "pickups": 28047
      }
    },
    "quadstats": {
      "accountid": "2579249340",
      "gamesplayed": 3128,
      "wins": 358,
      "kills": 8349,
      "detailedstats": {
        "deaths": 2770,
        "topntimes": 856,
        "distancetravelled": 14944712,
        "survivaltime": 1894238,
        "revives": 983,
        "highestkills": 20,
        "damage": 4320015,
        "roadkills": 16,
        "headshots": 3282,
        "headshotkills": 828,
        "knockdown": 9296,
        "pickups": 358336
      }
    }
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}


// CS Ranked
{
  "success": true,
  "uid": "2579249340",
  "region": "BD",
  "gamemode": "cs",
  "matchmode": "CAREER",
  "stats": {
    "csstats": {
      "accountid": "2579249340",
      "gamesplayed": 6560,
      "wins": 3341,
      "kills": 22533,
      "detailedstats": {
        "mvpcount": 1829,
        "doublekills": 4095,
        "triplekills": 1133,
        "fourkills": 207,
        "damage": 11504513,
        "headshotkills": 3930,
        "knockdowns": 25318,
        "revivals": 4791,
        "assists": 14783,
        "deaths": 20436
      }
    }
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
          </Coll>
          <Coll title="Error Responses">
            <CodeBlock>{`{
  "error": "Please provide UID.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Please provide REGION.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "UID must be numeric.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "gamemode must be 'br' or 'cs'.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "matchmode must be 'CAREER', 'NORMAL', or 'RANKED'.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Unsupported region. Supported: ['BD', 'IND', 'PK', 'SG', 'ID', 'TH', 'VN', 'TW', 'BR', 'SAC', 'US', 'NA', 'ME', 'RU', 'CIS']",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "No stats found for this player.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Invalid UID or Region. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Free Fire player data service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard id="ep-bhau2" method="GET" path="/freefireinfo/bhau2" title="Player Profile V2 (Readable)">
          <div className="desc-block" style={{ margin: 0 }}>
            Same player data as <InlineCode c="/bhau" />, but every ID is already converted into a <strong>readable name</strong> — banner, avatar, pin, title, ranks, character, skills, outfits, pet — plus an <strong>Elite Pass / Booyah Pass summary</strong>.
          </div>
          <CodeBlock>{`GET /freefireinfo/bhau2?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',    type: 'string', required: 'yes', description: 'Free Fire Player UID (digits only)' },
            { name: 'region', type: 'string', required: 'yes', description: 'Server Region (BD, IND, SG…)' },
            { name: 'key',    type: 'string', required: 'yes', description: 'Your Api Key' },
          ]} />
          <Coll title="Success Response">
            <CodeBlock>{`{
  "Account": {
    "AccountUid": "2579249340",
    "AccountName": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "AccountRegion": "BD",
    "AccountLevel": 70,
    "AccountLike": 111752,
    "AccountPrimeLevel": 4,
    "AccountEXP": 2799373,
    "AccountBanner": "Origin",
    "AccountAvatar": "Ryu",
    "AccountPin": "Legendary Cobra Pin",
    "AccountTitle": "2 Years Old",
    "BooyahPass": "Premium",
    "BooyahPassBadges": 108,
    "EquippedAnimation": "Guardian Drachen",
    "TransformAnimation": null,
    "EquippedWeapon": "MP40 - Crazy Bunny",
    "BrRank": "Master II",
    "BrRankPoints": 7552,
    "CsRank": "Elite Heroic",
    "CsStar": "Elite Heroic 38 star",
    "RankSeason": "Season 54",
    "ShowBrRank": true,
    "ShowCsRank": true,
    "OBVersion": "OB56",
    "HonorScore": 98,
    "AccountCreateTime": "29 Nov 2020, 08:20 PM (BDT)",
    "AccountLastLogin": "20 Dec 2026, 02:37 PM (BDT)"
  },
  "Profile": {
    "SelectedCharacter": "Maxim",
    "EquippedSkills": [
      "Tatsuya (Active)",
      "Maxim (Passive)",
      "Maro (Passive)",
      "Luna (Passive)"
    ],
    "EquippedOutfits": [
      "Scorching Seal (Top)",
      "Purple Shade (Head)",
      "Jock Shock (Mask)",
      "Plaid Casual Pants",
      "Bangladesh Facepaint",
      "White Sport"
    ]
  },
  "Guild": {
    "GuildId": "3051569356",
    "GuildName": "TEAMㅤX-MᎧD",
    "GuildLevel": 7,
    "GuildMembers": 52,
    "GuildCapacity": 55,
    "GuildLeaderId": "4938515167"
  },
  "Pet": {
    "PetName": "Siam",
    "PetType": "Kitty",
    "PetLevel": 6,
    "PetEXP": 3007,
    "PetSkin": "Night Kitty",
    "PetSkill": "Dragon Glare"
  },
  "Social": {
    "Gender": "Male",
    "Language": "EN",
    "ActiveTime": "Morning",
    "ActiveDays": "Flexible",
    "ModePrefer": "Entertainment",
    "Signature": "ওই ছেলে বন্ধু হবি,খুব ভালোবাসবো।",
    "RankShow": "BR"
  },
  "Extra": {
    "EpBpSummary": {
      "BooyahPass": {
        "TotalBP": 44,
        "PremiumBP": 6,
        "NormalBP": 38,
        "TotalBPBadges": 5800
      },
      "ElitePass": {
        "TotalEP": 21,
        "PremiumEP": 1,
        "NormalEP": 20,
        "TotalEPBadges": 4116
      },
      "CurrentSeasonBadges": 108,
      "TotalEPBPBadges": 10024
    }
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
            <p className="ep-note">
              <InlineCode c="Guild" />, <InlineCode c="GuildLeader" /> and <InlineCode c="Pet" /> are <InlineCode c="null" /> when the player has none. The names above are placeholders — the API returns the real in-game names.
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
  "error": "Invalid UID or Region. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Player not found. Check the UID and Region.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Free Fire player data service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}

{
  "error": "Could not read player data. Please try again.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard id="ep-bhau3" method="GET" path="/freefireinfo/bhau3" title="Player Profile V3 (Full)">
          <div className="desc-block" style={{ margin: 0 }}>
            Everything from <strong>V2</strong>, plus the player&apos;s <strong>Dynamic Duo</strong> (with partner) and <strong>full Guild details</strong> — members, glory, leadership, join settings, tags and welcome message.
          </div>
          <CodeBlock>{`GET /freefireinfo/bhau3?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',    type: 'string', required: 'yes', description: 'Free Fire Player UID (digits only)' },
            { name: 'region', type: 'string', required: 'yes', description: 'Server Region (BD, IND, SG…)' },
            { name: 'key',    type: 'string', required: 'yes', description: 'Your Api Key' },
          ]} />
          <Coll title="Success Response (new blocks only)">
            <p className="ep-note">
              The response contains every block of <a href="#ep-bhau2"><InlineCode c="/bhau2" /></a>. The <InlineCode c="Guild" /> block is replaced by the full version below, and <InlineCode c="DynamicDuo" /> is added right after <InlineCode c="Profile" />.
            </p>
            <CodeBlock>{`{
  "Account": {
    "AccountUid": "2579249340",
    "AccountName": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "AccountRegion": "BD",
    "AccountLevel": 70,
    "AccountLike": 111752,
    "AccountPrimeLevel": 4,
    "AccountEXP": 2799373,
    "AccountBanner": "Origin",
    "AccountAvatar": "Ryu",
    "AccountPin": "Legendary Cobra Pin",
    "AccountTitle": "2 Years Old",
    "BooyahPass": "Premium",
    "BooyahPassBadges": 108,
    "EquippedAnimation": "Guardian Drachen",
    "TransformAnimation": null,
    "EquippedWeapon": "MP40 - Crazy Bunny",
    "BrRank": "Master II",
    "BrRankPoints": 7552,
    "CsRank": "Elite Heroic",
    "CsStar": "Elite Heroic 38 star",
    "RankSeason": "Season 54",
    "ShowBrRank": true,
    "ShowCsRank": true,
    "OBVersion": "OB56",
    "HonorScore": 98,
    "AccountCreateTime": "29 Nov 2020, 08:20 PM (BDT)",
    "AccountLastLogin": "20 Dec 2026, 02:37 PM (BDT)"
  },
  "Profile": {
    "SelectedCharacter": "Maxim",
    "EquippedSkills": [
      "Tatsuya (Active)",
      "Maxim (Passive)",
      "Maro (Passive)",
      "Luna (Passive)"
    ],
    "EquippedOutfits": [
      "Scorching Seal (Top)",
      "Purple Shade (Head)",
      "Jock Shock (Mask)",
      "Plaid Casual Pants",
      "Bangladesh Facepaint",
      "White Sport"
    ]
  },
  "DynamicDuo": {
    "Status": "Active",
    "Level": 1,
    "Score": 20,
    "Together": "595 days",
    "Since": "May 04, 2025 at 04:08 PM (BD Time)",
    "Partner": {
      "Name": "࿇Sιαm Bhαυ࿇",
      "UID": "2980557382",
      "Level": 64,
      "Likes": 45716,
      "Region": "BD"
    }
  },
  "Guild": {
    "GuildID": 3051569356,
    "GuildName": "TEAMㅤX-MᎧD",
    "GuildRegion": "BD",
    "GuildLevel": 7,
    "GuildCreateDate": "2024-03-05 08:44:51",
    "GuildMembers": {
      "Current": 52,
      "Max": 55
    },
    "Glory": {
      "Weekly": 504697,
      "ActivityPoints": 48399
    },
    "Leadership": {
      "Leader": {
        "Uid": 4938515167,
        "Name": "—͞ＦＬＯＲＡㅤ♡"
      },
      "ActingLeader": {
        "Uid": 3256010007,
        "Name": "XM—͞SENIOR¡!"
      },
      "Elders": [
        {
          "Uid": 8697629432,
          "Name": "Sʜᴜᴠoㅤ!!"
        }
      ]
    },
    "GuildJoinSettings": {
      "MinBrRank": "Default",
      "MinCsRank": "Default",
      "AutoApproval": false
    },
    "GuildTags": [
      "Competition",
      "Mic required",
      "Everyday",
      "BR Sniper",
      "Battle Royale"
    ],
    "WelcomeMessage": "রাগ করলা?"
  },
  "Pet": {
    "PetName": "Siam",
    "PetType": "Kitty",
    "PetLevel": 6,
    "PetEXP": 3007,
    "PetSkin": "Night Kitty",
    "PetSkill": "Dragon Glare"
  },
  "Social": {
    "Gender": "Male",
    "Language": "EN",
    "ActiveTime": "Morning",
    "ActiveDays": "Flexible",
    "ModePrefer": "Entertainment",
    "Signature": "ওই ছেলে বন্ধু হবি,খুব ভালোবাসবো।",
    "RankShow": "BR"
  },
  "Extra": {
    "EpBpSummary": {
      "BooyahPass": {
        "TotalBP": 44,
        "PremiumBP": 6,
        "NormalBP": 38,
        "TotalBPBadges": 5800
      },
      "ElitePass": {
        "TotalEP": 21,
        "PremiumEP": 1,
        "NormalEP": 20,
        "TotalEPBadges": 4116
      },
      "CurrentSeasonBadges": 108,
      "TotalEPBPBadges": 10024
    }
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
            <p className="ep-note">
              <InlineCode c="DynamicDuo" /> is <InlineCode c="null" /> when the player has no duo. If the full guild lookup fails, <InlineCode c="Guild" /> falls back to a short block (ID, name, level, members) instead of failing the whole request.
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
  "error": "Invalid UID or Region. Please check and try again.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Player not found. Check the UID and Region.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Free Fire player data service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}

{
  "error": "Could not read player data. Please try again.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard id="ep-levelinfo" method="GET" path="/freefireinfo/levelinfo" title="Level & EXP Progress">
          <div className="desc-block" style={{ margin: 0 }}>
            Lightweight lookup — returns the player&apos;s <strong>level, EXP</strong> and exactly how much EXP is needed for the <strong>next level</strong>.
          </div>
          <CodeBlock>{`GET /freefireinfo/levelinfo?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'uid',    type: 'string', required: 'yes', description: 'Free Fire Player UID (digits only)' },
            { name: 'region', type: 'string', required: 'yes', description: 'Server Region (BD, IND, SG…)' },
            { name: 'key',    type: 'string', required: 'yes', description: 'Your Api Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "Account": {
    "Nickname": "Sɪᴀᴍ Bʜᴀᴜ✈",
    "UID": 2579249340,
    "Region": "BD",
    "Level": 70,
    "EXP": 2799373,
    "NextLevel": 71,
    "NextLevelEXP": 3059506,
    "EXPNeeded": 260133,
    "LevelProgress": "13.86%"
  },
  "Owner": {
    "Name": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}


// Errors
{ "error": "Please provide a valid UID.", "error_code": "INVALID_PARAMS" }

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
  "error": "Player not found. Check the UID and Region.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Free Fire player data service is unavailable right now.",
  "error_code": "SERVER_DOWN"
}

{
  "error": "Could not read player data. Please try again.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
            <p className="ep-note">
              At the maximum level, <InlineCode c="NextLevel" /> stays at <InlineCode c="100" />, <InlineCode c="EXPNeeded" /> is <InlineCode c="0" /> and <InlineCode c="LevelProgress" /> is <InlineCode c='"100.00%"' />.
            </p>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}
