import {
  Users, Shield, Unlock, Edit3, Tag, Package, Map,
} from 'lucide-react'
import outfitSample from '../../img/outfits.png'
import outfit2Sample from '../../img/outfits2.png'
import {
  AnimSection, CodeBlock, InlineCode, SecH, SecBadges, EpCard, EpLabel, ParamTable, Coll,
} from './DocsPrimitives'

export function S8() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s8">
        <SecH id="s8" num={8} icon={<Users size={18} />} title="Friends" />
        <SecBadges group="/friends" count={6} color="#2563eb" />
        <div className="desc-block">
          Complete friend management toolkit — add/remove friends, list friends, star/unstar friends, set/remove friend aliases.
        </div>

        <EpCard method="GET" path="/friends/friend_action" title="Add / Remove Friend">
          <CodeBlock>{`GET /friends/friend_action?jwt=YOUR_JWT&uid=TARGET_UID&action=add&key=YOUR_KEY
GET /friends/friend_action?jwt=YOUR_JWT&uid=TARGET_UID&action=remove&key=YOUR_KEY`}</CodeBlock>
          <ParamTable showValuesOnly params={[
            { name: 'jwt',    type: 'string', required: 'yes', values: '—',           description: 'Free Fire JWT Bearer Token' },
            { name: 'uid',    type: 'string', required: 'yes', values: '—',           description: 'Target player UID' },
            { name: 'action', type: 'string', required: 'yes', values: 'add, remove', description: 'Action type' },
            { name: 'key',    type: 'string', required: 'yes', values: '—',           description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`{
  "message": "Friend Request Sent Successfully",
  "response_status": 200
}


{
  "message": "Friend Removed Successfully",
  "response_status": 200
}


{
  "message": "JWT token is required as '?jwt=YOUR_TOKEN'"
}

{
  "message": "uid and action are required"
}

{
  "message": "Invalid action. Use 'add' or 'remove'."
}

{
  "message": "Invalid ID format or Encrypt_ID failed"
}

{
  "error": "Invalid JWT, UID or action. Please check and try again.",
  "error_code": "INVALID_PARAMS",
  "upstream_status": 400,
  "response_text": "..."
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "upstream_status": 401,
  "response_text": "..."
}

{
  "error": "This UID was not found or is not in your friend list.",
  "error_code": "NOT_FOUND",
  "upstream_status": 404,
  "response_text": "..."
}

{
  "error": "Friend system is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/friends/list" title="Full Friends List">
          <CodeBlock>{`GET /friends/list?jwt=YOUR_JWT&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'jwt', type: 'string', required: 'yes', description: 'Free Fire JWT Bearer Token' },
            { name: 'key', type: 'string', required: 'yes', description: 'Your API Key (with friendslist access)' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`{
  "success": true,
  "friends_count": 5,
  "friends_list": [
    {
      "nickname": "ProGamer01",
      "user_id": "1234567890"
    },
    {
      "nickname": "SnipeKing",
      "user_id": "9876543210"
    },
    {
      "nickname": "RushPlayer",
      "user_id": "4567891230"
    }
  ]
}


{
  "success": false,
  "error": "jwt parameter is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "friends_count": 0,
  "friends_list": []
}

{
  "error": "Free Fire server took too long to respond. Please try again.",
  "error_code": "TIMEOUT",
  "friends_count": 0,
  "friends_list": []
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/friends/addstar" title="Star a Friend">
          <CodeBlock>{`GET /friends/addstar?jwt=YOUR_JWT&uid=TARGET_UID&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'jwt', type: 'string', required: 'yes', description: 'Your JWT Token (region auto-detected)' },
            { name: 'uid', type: 'string', required: 'yes', description: "Friend's UID to star" },
            { name: 'key', type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "message": "UID 1234567890 successfully starred ⭐",
  "response_hex": "0a..."
}


// Errors
{
  "error": "jwt parameter is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "uid parameter is required and must be a number",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Invalid JWT: ...",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Region not found in token",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "upstream_status": 401,
  "uid": 1234567890,
  "region": "BD"
}

{
  "error": "Free Fire server took too long to respond. Please try again.",
  "error_code": "TIMEOUT"
}

{
  "error": "Friend system is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/friends/removestar" title="Unstar a Friend">
          <CodeBlock>{`GET /friends/removestar?jwt=YOUR_JWT&uid=TARGET_UID&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'jwt', type: 'string', required: 'yes', description: 'Your JWT Token' },
            { name: 'uid', type: 'string', required: 'yes', description: "Friend's UID to unstar" },
            { name: 'key', type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success Response">
            <CodeBlock>{`{
  "status": "success",
  "message": "UID 1234567890 successfully unstarred ✅"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/friends/setalias" title="Set Friend Alias / Nickname">
          <CodeBlock>{`GET /friends/setalias?jwt=YOUR_JWT&uid=TARGET_UID&alias=BestBro&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'jwt',   type: 'string', required: 'yes', description: 'Your JWT Token' },
            { name: 'uid',   type: 'string', required: 'yes', description: "Friend's UID" },
            { name: 'alias', type: 'string', required: 'yes', description: 'New alias (max 12 characters)' },
            { name: 'key',   type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`{
  "status": "success",
  "message": "Alias 'BestBro' set for UID 1234567890 ✅"
}


{
  "error": "alias parameter is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Alias too long! Max 12 characters (got 18)",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "upstream_status": 401,
  "uid": 1234567890,
  "alias": "BestBro",
  "region": "BD"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/friends/removealias" title="Remove Friend Alias">
          <CodeBlock>{`GET /friends/removealias?jwt=YOUR_JWT&uid=TARGET_UID&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'jwt', type: 'string', required: 'yes', description: 'Your JWT Token' },
            { name: 'uid', type: 'string', required: 'yes', description: "Friend's UID" },
            { name: 'key', type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success Response">
            <CodeBlock>{`{
  "status": "success",
  "message": "Alias removed for UID 1234567890 ✅"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S9() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s9">
        <SecH id="s9" num={9} icon={<Shield size={18} />} title="Guild" />
        <SecBadges group="/guild" count={4} color="#FF6B00" />
        <div className="desc-block">
          Complete guild/clan management — read full guild info, join, leave, or <strong>create a brand new guild</strong> programmatically.
        </div>

        <EpCard method="GET" path="/guild/info" title="Guild / Clan Information">
          <CodeBlock>{`GET /guild/info?clan_id=3048889605&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'clan_id', type: 'string', required: 'yes', description: 'Free Fire Guild/Clan ID' },
            { name: 'key',     type: 'string', required: 'yes', description: 'Your API Key (with guildinfo access)' },
          ]} />
          <Coll title="Full Success Response">
            <CodeBlock>{`{
  "Guild": {
    "GuildID": 3051569356,
    "GuildName": "TEAMㅤX-MᎧD",
    "GuildRegion": "BD",
    "GuildLevel": 7,
    "GuildCreateDate": "2024-03-05 08:44:51"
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
        "Uid": 1863551336,
        "Name": "XM—͞APPLE"
      },
      {
        "Uid": 2579249340,
        "Name": "XM—͞SIAMBHAU"
      },
      {
        "Uid": 8697629432,
        "Name": "Sʜᴜᴠoㅤ!!"
      }
    ]
  },
  "Members": {
    "Current": 55,
    "Max": 55
  },
  "Glory": {
    "Weekly": 570982,
    "ActivityPoints": 28968
  },
  "JoinSettings": {
    "MinBrRank": "Default",
    "MinCsRank": "Default",
    "AutoApproval": false
  },
  "Tags": [
    "Competition",
    "Mic required",
    "Everyday",
    "BR Sniper",
    "Battle Royale"
  ],
  "Welcome": "রাগ করলা?",
  "OthersShit": {
    "XP": 202650,
    "Balance": 10603,
    "Upgrades": 24,
    "Rank": 7,
    "ExtendedTimes": 1,
    "LastActive": "2025-08-13 20:43:38",
    "UpdatedAt": "2026-12-07 18:12:33"
  },
  "Owner": {
    "Owner": "SiamBhau",
    "Telegram": "t.me/SiamBhau"
  }
}`}</CodeBlock>
          </Coll>
          <Coll title="Error Responses">
            <CodeBlock>{`{
  "error": "clan_id parameter is required",
  "error_code": "INVALID_PARAMS"
}


{
  "error": "Invalid clan_id",
  "error_code": "INVALID_PARAMS"
}


{
  "error": "Guild not found. Check the Clan ID.",
  "error_code": "NOT_FOUND"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/guild/join" title="Join a Guild">
          <CodeBlock>{`GET /guild/join?clan_id=3048889605&jwt=YOUR_JWT&key=YOUR_KEY
GET /guild/join?clan_id=3048889605&uid=YOUR_UID&pass=YOUR_PASSWORD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'clan_id',    type: 'string', required: 'yes', description: 'Target Guild/Clan ID' },
            { name: 'jwt',        type: 'string', required: 'alt', description: 'Your JWT (preferred)' },
            { name: 'uid + pass', type: 'string', required: 'alt', description: 'UID + Password (alternative login)' },
            { name: 'key',        type: 'string', required: 'yes', description: 'Your API Key (with guild access)' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`{
  "success": true,
  "action": "Join Guild",
  "clan_id": "3048889605",
  "uid": "2579249340",
  "name": "SiamBhau",
  "region": "BD",
  "login_method": "jwt",
  "server_response": ""
}


{
  "success": false,
  "error": "clan_id required",
  "error_code": "INVALID_PARAMS"
}


{
  "success": false,
  "error": "No login credentials provided",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "Invalid JWT",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "Guest login failed",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Guild service is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/guild/leave" title="Leave a Guild">
          <CodeBlock>{`GET /guild/leave?clan_id=3048889605&jwt=YOUR_JWT&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'clan_id',    type: 'string', required: 'yes', description: 'Current Guild/Clan ID' },
            { name: 'jwt',        type: 'string', required: 'alt', description: 'Your JWT (preferred)' },
            { name: 'uid + pass', type: 'string', required: 'alt', description: 'UID + Password (alternative login)' },
            { name: 'key',        type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`{
  "success": true,
  "action": "Leave Guild",
  "clan_id": "3048889605",
  "uid": "2579249340",
  "region": "BD",
  "login_method": "jwt"
}


// Errors
{
  "success": false,
  "error": "clan_id required",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "No login credentials provided",
  "error_code": "INVALID_PARAMS"
}

{
  "success": false,
  "error": "Invalid JWT",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Guild service is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}


// Join / Leave rejected by the game server (real HTTP status now — not 200)
{
  "error": "Guild action failed (already in a guild, guild full, or name already taken).",
  "error_code": "CONFLICT",
  "success": false,
  "action": "Join Guild",
  "clan_id": "3048889605",
  "uid": "4147917569",
  "name": "PlayerName",
  "region": "BD",
  "login_method": "Direct JWT",
  "detail": "<reason returned by the game server>"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="POST" path="/guild/create" title="Create a New Guild">
          <CodeBlock>{`POST /guild/create?key=YOUR_KEY
Authorization: Bearer YOUR_JWT
Content-Type: application/json

{
  "guild_name": "MyGuild",
  "slogan":     "Best Guild BD",
  "payment":    1,
  "auto_approval": 2,
  "avatar":     10,
  "tags":       [1, 4, 13],
  "min_level":  20
}`}</CodeBlock>
          <ParamTable showValuesOnly colLabel="Body Field" params={[
            { name: 'guild_name',    type: 'string',  required: 'yes', values: '—',                              description: 'Guild display name' },
            { name: 'slogan',        type: 'string',  required: 'yes', values: '—',                              description: 'Short slogan / tagline' },
            { name: 'payment',       type: 'integer', required: 'yes', values: '1 (Coins) / 2 (Diamonds)',       description: 'Payment currency' },
            { name: 'auto_approval', type: 'integer', required: 'yes', values: '1 (OFF) / 2 (ON)',               description: 'Auto-approve members' },
            { name: 'avatar',        type: 'integer', required: 'yes', values: '10 (Lion) / 11 (Wolf)',          description: 'Guild avatar icon' },
            { name: 'tags',          type: 'array',   required: 'yes', values: '1–14 (must include 13 or 14)',   description: 'Activity & category tags' },
            { name: 'min_level',     type: 'integer', required: 'no',  values: '—',                              description: 'Minimum player level' },
            { name: 'min_br_rank',   type: 'integer', required: 'no',  values: '—',                              description: 'Minimum BR rank' },
            { name: 'min_cs_rank',   type: 'integer', required: 'no',  values: '—',                              description: 'Minimum CS rank' },
            { name: 'location',      type: 'integer', required: 'no',  values: 'default 59999',                  description: 'Region code' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "status": "success",
  "message": "Guild 'MyGuild' created successfully!",
  "guild_id": 3055551234,
  "guild_name": "MyGuild",
  "region": "BD"
}


// Errors
{
  "error": "Authorization header required. Format: Bearer <jwt_token>",
  "error_code": "TOKEN_EXPIRED"
}

{
  "error": "JSON body required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "guild_name is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "payment must be 1 (Coins) or 2 (Diamonds)",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "tags must include 13 (Casual) or 14 (Competition)",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Only one activity tag (1/2/3) allowed, got: [1, 2]",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Invalid JWT: ...",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Region not found in token",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "upstream_status": 401,
  "detail": "...",
  "guild_name": "MyGuild",
  "region": "BD"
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

export function S10() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s10">
        <SecH id="s10" num={10} icon={<Unlock size={18} />} title="JWT Decode" />
        <SecBadges group="/jwttokendecode" count={1} color="#7c3aed" />
        <div className="desc-block">Decodes a Free Fire JWT Bearer Token and exposes the full payload.</div>
        <EpCard method="GET" path="/jwttokendecode/decode" title="Decode JWT">
          <CodeBlock>{`GET /jwttokendecode/decode?token=YOUR_JWT_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'token', type: 'string', required: 'yes', description: 'Free Fire JWT Bearer Token' },
            { name: 'key',   type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`{
  "status": "success",
  "decoded": {
    "account_id": "2579249340",
    "nickname": "SiamBhau",
    "lock_region": "BD",
    "open_id": "abc123def456",
    "platform_type": 4,
    "iat": 1748000000,
    "exp": "2026-05-29 13:11:47 UTC",
    "iss": "freefire-game-server",
    "sub": "game-auth"
  }
}


{
  "status": "error",
  "message": "Missing token parameter"
}

{
  "error": "Invalid JWT format. Please paste the full token.",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Token is invalid or expired. Generate a new one and try again.",
  "error_code": "TOKEN_EXPIRED"
}

{
  "error": "Could not decode this token. It may be corrupted.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S11() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s11">
        <SecH id="s11" num={11} icon={<Edit3 size={18} />} title="Long Bio" />
        <SecBadges group="/longbio" count={1} color="#FF6B00" />
        <div className="desc-block">
          Sets a bio that <strong>exceeds the in-game character limit</strong> on a Free Fire account. Supports <strong>3 auth methods</strong>.
        </div>
        <EpCard method="GET" path="/longbio/bio_upload" title="Upload Long Bio">
          <EpLabel>Method 1: Via JWT (fastest)</EpLabel>
          <CodeBlock>{`GET /longbio/bio_upload?bio=FF+Pro+Player+SiamBhau&jwt=YOUR_JWT&key=YOUR_KEY`}</CodeBlock>
          <EpLabel>Method 2: Via UID + Password</EpLabel>
          <CodeBlock>{`GET /longbio/bio_upload?bio=BIO_TEXT&uid=YOUR_UID&pass=YOUR_PASS&key=YOUR_KEY`}</CodeBlock>
          <EpLabel>Method 3: Via Access Token</EpLabel>
          <CodeBlock>{`GET /longbio/bio_upload?bio=BIO_TEXT&access=YOUR_ACCESS_TOKEN&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'bio',        type: 'string', required: 'yes', description: 'Bio text to set' },
            { name: 'jwt',        type: 'string', required: 'alt', description: 'JWT — provide one of three auth methods' },
            { name: 'uid + pass', type: 'string', required: 'alt', description: 'UID + Password combo' },
            { name: 'access',     type: 'string', required: 'alt', description: 'Garena Access Token' },
            { name: 'key',        type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// JWT method
{
  "Owner": "SiamBhau",
  "status": "Success",
  "login_method": "Direct JWT",
  "code": 200,
  "bio": "FF Pro Player SiamBhau",
  "uid": "2579249340",
  "name": "SiamBhau",
  "region": "BD",
  "generated_jwt": "eyJ..."
}


// UID/Pass method
{
  "Owner": "SiamBhau",
  "status": "Success",
  "login_method": "UID/Pass Login",
  "code": 200,
  "bio": "FF Pro Player SiamBhau",
  "uid": "2579249340",
  "name": "SiamBhau",
  "region": "BD"
}


// Errors
{
  "status": "Error",
  "code": 400,
  "error": "Missing 'bio' parameter",
  "error_code": "INVALID_PARAMS"
}

{
  "status": "Error",
  "code": 400,
  "error": "Provide JWT, or UID/Pass, or Access Token",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "status": "Invalid Access Token",
  "code": 400,
  "details": "AccessToken invalid."
}

{
  "error": "JWT is invalid or expired. Generate a new JWT and try again.",
  "error_code": "TOKEN_EXPIRED",
  "status": "Error",
  "code": 401
}

{
  "error": "Guest login failed. Check the UID and password.",
  "error_code": "FORBIDDEN",
  "status": "Error",
  "code": 403
}

{
  "error": "Bio service is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN",
  "status": "Error",
  "code": 503
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S12() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s12">
        <SecH id="s12" num={12} icon={<Tag size={18} />} title="Name Changer" />
        <SecBadges group="/namechanger" count={1} color="#2563eb" />
        <div className="desc-block">Changes the in-game name of a Free Fire account.</div>
        <EpCard method="GET" path="/namechanger/name" title="Change In-Game Name">
          <CodeBlock>{`GET /namechanger/name?token=YOUR_JWT&name=SiamBhau&key=YOUR_KEY`}</CodeBlock>
          <ParamTable params={[
            { name: 'token', type: 'string', required: 'yes', description: 'Free Fire JWT Bearer Token' },
            { name: 'name',  type: 'string', required: 'yes', description: 'New in-game name' },
            { name: 'key',   type: 'string', required: 'yes', description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`// Success
{
  "Owner": "SiamBhau",
  "status": "success",
  "raw_content": "0a020801",
  "text": ""
}


// Name Already Used
{
  "Owner": "SiamBhau",
  "status": "failed",
  "raw_content": "...",
  "text": "BR_NAME_ALREADY_USED"
}


// Errors
{
  "error": "token and name are required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Name change service is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S13() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s13">
        <SecH id="s13" num={13} icon={<Package size={18} />} title="Outfits" />
        <SecBadges group="/outfits" count={2} color="#FF6B00" />
        <div className="desc-block">
          Renders a player&apos;s equipped outfit + character + weapon as a clean <strong>1024 × 1024 PNG image</strong>.
        </div>

        <EpCard method="GET" path="/outfits/outfit" title="Generate Outfit Image">
          <CodeBlock>{`GET /outfits/outfit?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'uid',    type: 'string', required: 'yes', values: '—', default: '—',  description: 'Free Fire Player UID' },
            { name: 'region', type: 'string', required: 'no',  values: '—', default: 'BD', description: 'Server Region' },
            { name: 'key',    type: 'string', required: 'yes', values: '—', default: '—',  description: 'Your API Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`HTTP 200 OK
Content-Type: image/png

[PNG Binary Image — 1024×1024px]
Outfit slots: Head, Body, Legs, Shoes, Backpack, Mask, Arm + Character + Weapon skin`}</CodeBlock>
            <p className="ep-note">Returns a direct PNG. Use as <InlineCode c={'<img src="API_URL">'} />.</p>
            <CodeBlock>{`{
  "error": "uid parameter is required",
  "error_code": "INVALID_PARAMS"
}

{
  "error": "Player not found, so the outfit image could not be created.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Could not fetch outfit data right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}`}</CodeBlock>
          </Coll>
          <figure className="sample-figure">
            <figcaption><span>Example image response</span><span className="sample-label">Demo sample</span></figcaption>
            <img src={outfitSample} alt="Example image returned by the Outfits API" />
          </figure>
        </EpCard>

        <EpCard id="ep-outfit2" method="GET" path="/outfits/outfit2" title="Outfit Image V2">
          <div className="desc-block" style={{ margin: 0 }}>
            The new <strong>hexagon design</strong> — the selected character in the centre, every equipped item inside its own hexagon, the player&apos;s <strong>selected pet</strong>, and an automatic <strong>gold background</strong> for high Prime levels.
          </div>
          <CodeBlock>{`GET /outfits/outfit2?uid=2579249340&region=BD&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'uid',    type: 'string', required: 'yes', values: '—', default: '—',  description: 'Free Fire Player UID' },
            { name: 'region', type: 'string', required: 'no',  values: '—', default: 'BD', description: 'Server Region' },
            { name: 'key',    type: 'string', required: 'yes', values: '—', default: '—',  description: 'Your Api Key' },
          ]} />
          <Coll title="Success / Error Responses">
            <CodeBlock>{`HTTP 200 OK
Content-Type: image/png

[PNG Binary Image — 1408×1117px]
9 hexagon slots: Head, Face, Mask, Weapon, Top, Pants, Shoes, Animation, Pet
+ selected Character in the centre`}</CodeBlock>
            <p className="ep-note">
              Players with <strong>Prime level 6 or higher</strong> get the <strong>gold</strong> background automatically; everyone else gets the standard one.
            </p>
            <p className="ep-note">Returns a direct PNG. Use as <InlineCode c={'<img src="API_URL">'} />.</p>
            <CodeBlock>{`{
  "error": "Player not found, so the outfit image could not be created.",
  "error_code": "NOT_FOUND"
}


{
  "error": "Could not fetch outfit data right now. Please try again later.",
  "error_code": "SERVER_DOWN"
}


{
  "error": "uid parameter is required",
  "error_code": "INVALID_PARAMS"
}`}</CodeBlock>
          </Coll>
          <figure className="sample-figure">
            <figcaption><span>Example image response</span><span className="sample-label">Outfits V2</span></figcaption>
            <img src={outfit2Sample} alt="Example image returned by the Outfits V2 API" />
          </figure>
        </EpCard>
      </div>
    </AnimSection>
  )
}

export function S14() {
  return (
    <AnimSection>
      <div className="sec-wrap" id="s14">
        <SecH id="s14" num={14} icon={<Map size={18} />} title="Craftlands" />
        <SecBadges group="/craftlands" count={2} color="#16a34a" />
        <div className="desc-block">
          Fetches Free Fire <strong>Craftland custom map</strong> information by map code — basic info + full game details with tags, modes, and download links.
        </div>

        <EpCard method="GET" path="/craftlands/info" title="Craftland Map Info (Quick)">
          <CodeBlock>{`GET /craftlands/info?map_code=ABC123&region=BD&lang=en&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'map_code', type: 'string', required: 'yes', values: '—', default: '—',  description: 'Craftland map code (with or without #)' },
            { name: 'region',   type: 'string', required: 'no',  values: '—', default: 'BD', description: 'Region code' },
            { name: 'lang',     type: 'string', required: 'no',  values: '—', default: 'en', description: 'Language code' },
            { name: 'key',      type: 'string', required: 'yes', values: '—', default: '—',  description: 'Your API Key' },
          ]} />
          <Coll title="Success Response">
            <CodeBlock>{`{
  "code": 0,
  "status": "success",
  "msg": "",
  "data": {
    "map_info": {
      "workshop_code": "#ABC123",
      "author_name": "MapMaker01",
      "map_name": "Sniper Arena",
      "description": "Best 1v1 sniper map for Free Fire",
      "team_count": 2,
      "game_mode": 12,
      "subscribe_count": 15890,
      "like_count": 8420,
      "estimated_play_time": "300 seconds",
      "tags": [
        1,
        4,
        13
      ]
    },
    "game_info": {
      "title": "Free Fire Craftland",
      "game_name": "Free Fire",
      "region": "BD",
      "language": "en",
      "android_download": "https://play.google.com/store/apps/details?id=com.dts.freefireth",
      "ios_download": "https://apps.apple.com/app/garena-free-fire/id1300146617",
      "ugc_url": "https://ff.garena.com/craftland"
    },
    "images": {
      "backgrounds": [...],
      "game_icon": "...",
      "share_image": "..."
    },
    "timestamps": {
      "start_time": 1750000000,
      "end_time": 1755000000,
      "start_time_formatted": "2025-06-15 12:30:00",
      "end_time_formatted": "2025-08-12 12:30:00"
    }
  }
}`}</CodeBlock>
          </Coll>
          <Coll title="Error Responses">
            <CodeBlock>{`{
  "code": 400,
  "status": "error",
  "msg": "map_code is required",
  "data": null
}


{
  "error": "Map not found. Check the map code and Region.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Craftland server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN",
  "upstream_status": 503
}

{
  "error": "Could not read map data. Please try again.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
          </Coll>
        </EpCard>

        <EpCard method="GET" path="/craftlands/map_details" title="Full Craftland Map Details">
          <div className="desc-block" style={{ margin: '0 0 12px' }}>
            Returns enriched map info — tags resolved to <strong>human-readable names</strong>, game-mode + template names, full social/download/region data.
          </div>
          <CodeBlock>{`GET /craftlands/map_details?map_code=ABC123&region=BD&lang=en&key=YOUR_KEY`}</CodeBlock>
          <ParamTable ext params={[
            { name: 'map_code', type: 'string', required: 'yes', values: '—', default: '—',  description: 'Craftland map code' },
            { name: 'region',   type: 'string', required: 'no',  values: '—', default: 'BD', description: 'Region code' },
            { name: 'lang',     type: 'string', required: 'no',  values: '—', default: 'en', description: 'Language code' },
            { name: 'key',      type: 'string', required: 'yes', values: '—', default: '—',  description: 'Your API Key' },
          ]} />
          <Coll title="Success Response">
            <CodeBlock>{`{
  "code": 0,
  "status": "success",
  "data": {
    "basic_info": {
      "workshop_code": "#ABC123",
      "map_name": "Sniper Arena",
      "author": "MapMaker01",
      "description": "Best 1v1 sniper map for Free Fire",
      "short_description": "Sniper 1v1"
    },
    "gameplay_info": {
      "team_count": 2,
      "group_mode": 1,
      "game_mode": {
        "id": 12,
        "name": "Sniper Only"
      },
      "mode_template": {
        "id": 5,
        "name": "Free For All"
      },
      "round_count": 3,
      "map_id": 901,
      "estimated_play_time": "300 - 600 seconds"
    },
    "social_info": {
      "subscribe_count": 15890,
      "like_count": 8420,
      "map_cover_url": "https://..."
    },
    "tags": [
      {
        "id": 1,
        "key": "tag_action",
        "name": "Action",
        "type": 1
      },
      {
        "id": 4,
        "key": "tag_pvp",
        "name": "PvP",
        "type": 2
      },
      {
        "id": 13,
        "key": "tag_casual",
        "name": "Casual",
        "type": 3
      }
    ],
    "download_info": {
      "android": "https://play.google.com/store/apps/details?id=com.dts.freefireth",
      "ios": "https://apps.apple.com/app/garena-free-fire/id1300146617",
      "ugc_portal": "https://ff.garena.com/craftland"
    },
    "region_info": {
      "region": "BD",
      "language": "en",
      "region_lang": "en_BD"
    }
  }
}`}</CodeBlock>
          </Coll>
          <Coll title="Error Responses">
            <CodeBlock>{`{
  "error": "map_code is required",
  "error_code": "INVALID_PARAMS"
}


{
  "error": "Map not found. Check the map code and Region.",
  "error_code": "NOT_FOUND"
}

{
  "error": "Craftland server is unavailable right now. Please try again later.",
  "error_code": "SERVER_DOWN",
  "upstream_status": 503
}

{
  "error": "Could not read map data. Please try again.",
  "error_code": "PARSE_FAIL"
}`}</CodeBlock>
          </Coll>
        </EpCard>
      </div>
    </AnimSection>
  )
}
