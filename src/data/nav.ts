export interface ApiGroupMeta {
  id: string
  name: string
  route: string
  count: number
  free?: boolean
}

export interface NavItemMeta {
  id: string
  label: string
  group: 'general' | 'api' | 'ref'
  count?: number
  free?: boolean
}

export const API_GROUPS: ApiGroupMeta[] = [
  { id: 's1',  name: 'Access To JWT',  route: '/accesstojwt',   count: 2 },
  { id: 's2',  name: 'Add Item',       route: '/additem',       count: 1 },
  { id: 's3',  name: 'Ban Check',      route: '/bancheck',      count: 1 },
  { id: 's4',  name: 'Bind Tools',     route: '/bind',          count: 7 },
  { id: 's5',  name: 'Banner',         route: '/banner',        count: 1 },
  { id: 's6',  name: 'EAT To JWT',     route: '/eattojwt',      count: 1 },
  { id: 's7',  name: 'Free Fire Info', route: '/freefireinfo',  count: 5, free: true },
  { id: 's8',  name: 'Friends',        route: '/friends',       count: 6 },
  { id: 's9',  name: 'Guild',          route: '/guild',         count: 4 },
  { id: 's10', name: 'JWT Decode',     route: '/jwttokendecode', count: 1 },
  { id: 's11', name: 'Long Bio',       route: '/longbio',       count: 1 },
  { id: 's12', name: 'Name Changer',   route: '/namechanger',   count: 1 },
  { id: 's13', name: 'Outfits',        route: '/outfits',       count: 2 },
  { id: 's14', name: 'Craftlands',     route: '/craftlands',    count: 2 },
  { id: 's15', name: 'Dynamic Duo',    route: '/dynamicduo',    count: 1 },
  { id: 's16', name: 'Login History',  route: '/loginhistory',  count: 1 },
  { id: 's17', name: 'Wish List',      route: '/wish',          count: 1 },
  { id: 's18', name: 'Wallet Info',    route: '/walletinfo',    count: 1 },
  { id: 's19', name: 'JWT Generate',   route: '/jwtgenerate',   count: 1 },
  { id: 's20', name: 'Pass History',   route: '/passhistory',   count: 5 },
]

export const NAV_ITEMS: NavItemMeta[] = [
  { id: 's-base',   label: 'Base URL & Auth', group: 'general' },
  { id: 's-groups', label: 'All API Groups',  group: 'general' },
  ...API_GROUPS.map(g => ({
    id: g.id,
    label: g.name,
    group: 'api' as const,
    count: g.count,
    free: g.free,
  })),
  { id: 's-regions', label: 'Regions',         group: 'ref' },
  { id: 's-errors',  label: 'Error Reference', group: 'ref' },
  { id: 's-contact', label: 'Contact',         group: 'ref' },
]

export function getTotalEndpoints(groups: ApiGroupMeta[] = API_GROUPS): number {
  return groups.reduce((sum, g) => sum + g.count, 0)
}

export const REGIONS: Array<[string, string, string]> = [
  ['BD', 'Bangladesh', 'South Asia'],
  ['IND', 'India', 'South Asia'],
  ['PK', 'Pakistan', 'South Asia'],
  ['SG', 'Singapore', 'Southeast Asia'],
  ['ID', 'Indonesia', 'Southeast Asia'],
  ['TH', 'Thailand', 'Southeast Asia'],
  ['VN', 'Vietnam', 'Southeast Asia'],
  ['TW', 'Taiwan', 'East Asia'],
  ['BR', 'Brazil', 'South America'],
  ['SAC', 'South America', 'South America'],
  ['US', 'United States', 'North America'],
  ['NA', 'North America', 'North America'],
  ['ME', 'Middle East', 'Middle East'],
  ['RU', 'Russia', 'CIS'],
  ['CIS', 'CIS Countries', 'CIS'],
  ['EUROPE', 'Europe', 'Europe'],
]

export interface HttpStatusRow {
  code: string
  badge: string
  cls: string
  desc: string
}

export const HTTP_STATUSES: HttpStatusRow[] = [
  { code: '200', badge: '200 Success',             cls: 'status-200', desc: 'Request completed successfully' },
  { code: '400', badge: '400 Bad Request',         cls: 'status-400', desc: 'INVALID_PARAMS — Missing or invalid parameter' },
  { code: '401', badge: '401 Unauthorized',        cls: 'status-401', desc: 'TOKEN_EXPIRED — JWT / access token is invalid or expired' },
  { code: '403', badge: '403 Forbidden',           cls: 'status-403', desc: 'FORBIDDEN — Wrong guest login / access denied · KEY_INVALID — Missing / invalid / expired / no-access API key · IP_BANNED — IP address is banned' },
  { code: '404', badge: '404 Not Found',           cls: 'status-404', desc: 'NOT_FOUND — Player, guild, map or data not found' },
  { code: '405', badge: '405 Method Not Allowed',  cls: 'status-400', desc: 'Endpoint does not support this HTTP method' },
  { code: '409', badge: '409 Conflict',            cls: 'status-400', desc: 'CONFLICT — Action not possible in the current state' },
  { code: '429', badge: '429 Too Many Requests',   cls: 'status-400', desc: 'RATE_LIMITED — Per-minute limit reached · QUOTA_EXCEEDED — Daily / monthly key quota finished' },
  { code: '500', badge: '500 Server Error',        cls: 'status-500', desc: 'INTERNAL — Something went wrong on our side' },
  { code: '502', badge: '502 Bad Gateway',         cls: 'status-502', desc: 'PARSE_FAIL — Unexpected response from the game server · UPSTREAM_ERROR — Game server answered with an error (often bad input)' },
  { code: '503', badge: '503 Service Unavailable', cls: 'status-500', desc: 'SERVER_DOWN — Free Fire / Garena server unavailable · MAINTENANCE — API is under maintenance' },
  { code: '504', badge: '504 Timeout',             cls: 'status-504', desc: 'TIMEOUT — Free Fire server took too long to respond' },
]

export interface ErrorCodeRow {
  code: string
  http: string
  message: string
}

export const ERROR_CODES: ErrorCodeRow[] = [
  { code: 'INVALID_PARAMS', http: '400', message: 'Invalid or missing parameters. Please check and try again.' },
  { code: 'TOKEN_EXPIRED',  http: '401', message: 'Token is invalid or expired. Generate a new one and try again.' },
  { code: 'FORBIDDEN',      http: '403', message: 'Access denied for this request.' },
  { code: 'NOT_FOUND',      http: '404', message: 'Requested data was not found.' },
  { code: 'CONFLICT',       http: '409', message: 'Request conflicts with the current state. Please check and try again.' },
  { code: 'RATE_LIMITED',   http: '429', message: 'Too many requests. Please wait a moment and try again.' },
  { code: 'INTERNAL',       http: '500', message: 'Something went wrong on our side. Please try again later.' },
  { code: 'PARSE_FAIL',     http: '502', message: 'Received an unexpected response from the game server. Please try again.' },
  { code: 'SERVER_DOWN',    http: '503', message: 'Free Fire server is unavailable right now. Please try again later.' },
  { code: 'TIMEOUT',        http: '504', message: 'Free Fire server took too long to respond. Please try again.' },
  { code: 'UPSTREAM_ERROR', http: '502', message: 'The game server could not process this request. Please check the input or try again later.' },
  { code: 'KEY_INVALID',    http: '403', message: 'API key is missing, invalid or has no access to this endpoint.' },
  { code: 'QUOTA_EXCEEDED', http: '429', message: 'Quota for this API key is exhausted. Please try again later.' },
  { code: 'MAINTENANCE',    http: '503', message: 'API is under maintenance. Please try again later.' },
  { code: 'IP_BANNED',      http: '403', message: 'This IP address is banned from using the API.' },
]

export interface GroupErrorRow {
  group: string
  errorCode: string
  message: string
}

export const UID_REGION_GROUP_ERRORS: GroupErrorRow[] = [
  { group: 'freefireinfo', errorCode: 'INVALID_PARAMS', message: 'Invalid UID or Region. Please check and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'Player not found. Check the UID and Region.' },
  { group: '',             errorCode: 'TOKEN_EXPIRED',  message: 'Region account session expired. Please try again in a moment.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Free Fire player data service is unavailable right now.' },
  { group: '',             errorCode: 'PARSE_FAIL',     message: 'Could not read player data. Please try again.' },
  { group: 'banner',       errorCode: 'INVALID_PARAMS', message: 'Invalid UID or Region. Please check and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'Player not found, so the banner could not be created.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Could not fetch profile data for the banner right now.' },
  { group: '',             errorCode: 'PARSE_FAIL',     message: 'Banner could not be generated. Please try again.' },
  { group: 'outfits',      errorCode: 'INVALID_PARAMS', message: 'Invalid UID or Region. Please check and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'Player not found, so the outfit image could not be created.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Could not fetch outfit data right now. Please try again later.' },
  { group: '',             errorCode: 'PARSE_FAIL',     message: 'Outfit image could not be generated. Please try again.' },
  { group: 'dynamicduo',   errorCode: 'INVALID_PARAMS', message: 'Invalid UID or Region. Please check and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'No Dynamic Duo data found for this player.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Dynamic Duo service is unavailable right now.' },
  { group: 'wish',         errorCode: 'INVALID_PARAMS', message: 'Invalid UID or Region. Please check and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'No wishlist found for this player.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Wishlist service is unavailable right now.' },
  { group: 'walletinfo',   errorCode: 'INVALID_PARAMS', message: 'Invalid UID or Region. Please check and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'No wallet data found for this player.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Wallet service is unavailable right now.' },
  { group: 'passhistory',  errorCode: 'INVALID_PARAMS', message: 'Invalid UID or Region. Please check and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'Player not found, or no pass history for this player.' },
  { group: '',             errorCode: 'TOKEN_EXPIRED',  message: 'Region account session expired. Please try again in a moment.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Pass history service is unavailable right now.' },
  { group: '',             errorCode: 'PARSE_FAIL',     message: 'Could not read pass data. Please try again.' },
  { group: 'loginhistory', errorCode: 'INVALID_PARAMS', message: 'Invalid or missing JWT. Please check and try again.' },
  { group: '',             errorCode: 'TOKEN_EXPIRED',  message: 'JWT is invalid or expired. Generate a new JWT and try again.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'No login history found for this player.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Login history service is unavailable right now.' },
  { group: 'bancheck',     errorCode: 'INVALID_PARAMS', message: 'Invalid UID. UID must be numeric.' },
  { group: '',             errorCode: 'NOT_FOUND',      message: 'Account not found for this UID.' },
  { group: '',             errorCode: 'SERVER_DOWN',    message: 'Ban check service is unavailable right now.' },
]

export const JWT_GROUP_ERRORS: GroupErrorRow[] = [
  { group: 'friends',     errorCode: 'INVALID_PARAMS', message: 'Invalid JWT, UID or action. Please check and try again.' },
  { group: '',            errorCode: 'TOKEN_EXPIRED',  message: 'JWT is invalid or expired. Generate a new JWT and try again.' },
  { group: '',            errorCode: 'NOT_FOUND',      message: 'This UID was not found or is not in your friend list.' },
  { group: '',            errorCode: 'CONFLICT',       message: 'This friend action is not possible right now (already done or limit reached).' },
  { group: '',            errorCode: 'SERVER_DOWN',    message: 'Friend system is unavailable right now. Please try again later.' },
  { group: 'guild',       errorCode: 'INVALID_PARAMS', message: 'Invalid Clan ID, JWT or guild name. Please check and try again.' },
  { group: '',            errorCode: 'TOKEN_EXPIRED',  message: 'JWT is invalid or expired. Generate a new JWT and try again.' },
  { group: '',            errorCode: 'NOT_FOUND',      message: 'Guild not found. Check the Clan ID.' },
  { group: '',            errorCode: 'CONFLICT',       message: 'Guild action failed (already in a guild, guild full, or name already taken).' },
  { group: '',            errorCode: 'SERVER_DOWN',    message: 'Guild service is unavailable right now. Please try again later.' },
  { group: 'longbio',     errorCode: 'INVALID_PARAMS', message: 'Bio is empty or too long, or the JWT is missing.' },
  { group: '',            errorCode: 'FORBIDDEN',      message: 'Guest login failed. Check the UID and password.' },
  { group: '',            errorCode: 'TOKEN_EXPIRED',  message: 'JWT is invalid or expired. Generate a new JWT and try again.' },
  { group: '',            errorCode: 'SERVER_DOWN',    message: 'Bio service is unavailable right now. Please try again later.' },
  { group: 'namechanger', errorCode: 'INVALID_PARAMS', message: 'Invalid name or token. Please check and try again.' },
  { group: '',            errorCode: 'TOKEN_EXPIRED',  message: 'Token is invalid or expired. Generate a new one and try again.' },
  { group: '',            errorCode: 'CONFLICT',       message: 'Name could not be changed (no rename card, cooldown active, or name taken).' },
  { group: '',            errorCode: 'SERVER_DOWN',    message: 'Name change service is unavailable right now. Please try again later.' },
  { group: 'additem',     errorCode: 'INVALID_PARAMS', message: 'Invalid items format or JWT. Please check and try again.' },
  { group: '',            errorCode: 'TOKEN_EXPIRED',  message: 'JWT is invalid or expired. Generate a new JWT and try again.' },
  { group: '',            errorCode: 'SERVER_DOWN',    message: 'Item service is unavailable right now. Please try again later.' },
]

export const GARENA_GROUP_ERRORS: GroupErrorRow[] = [
  { group: 'bind',           errorCode: 'INVALID_PARAMS', message: 'Invalid access token, email, OTP or security code. Please check and try again.' },
  { group: '',               errorCode: 'TOKEN_EXPIRED',  message: 'Access token is invalid or expired. Please login again and get a new one.' },
  { group: '',               errorCode: 'CONFLICT',       message: 'Bind action is not allowed right now (wrong OTP, request pending, or cooldown).' },
  { group: '',               errorCode: 'SERVER_DOWN',    message: 'Garena server is unavailable right now. Please try again later.' },
  { group: '',               errorCode: 'PARSE_FAIL',     message: 'Unexpected response from Garena. Please try again.' },
  { group: 'accesstojwt',    errorCode: 'INVALID_PARAMS', message: 'Provide an access_token, or guest UID and password.' },
  { group: '',               errorCode: 'TOKEN_EXPIRED',  message: 'Access token is invalid or expired. Please get a new one.' },
  { group: '',               errorCode: 'FORBIDDEN',      message: 'Wrong UID or Password, or the account is unregistered or banned.' },
  { group: '',               errorCode: 'SERVER_DOWN',    message: 'Login server is unavailable right now. Please try again later.' },
  { group: 'eattojwt',       errorCode: 'INVALID_PARAMS', message: 'EAT token is missing or in the wrong format.' },
  { group: '',               errorCode: 'TOKEN_EXPIRED',  message: 'EAT token is invalid or expired. Please get a new one.' },
  { group: '',               errorCode: 'SERVER_DOWN',    message: 'Login server is unavailable right now. Please try again later.' },
  { group: 'jwtgenerate',    errorCode: 'INVALID_PARAMS', message: 'Invalid UID, password or access token. Please check and try again.' },
  { group: '',               errorCode: 'TOKEN_EXPIRED',  message: 'Credentials are invalid or expired. Please check and try again.' },
  { group: '',               errorCode: 'FORBIDDEN',      message: 'Wrong UID or Password, or the account is unregistered or banned.' },
  { group: '',               errorCode: 'SERVER_DOWN',    message: 'JWT service is unavailable right now. Please try again later.' },
  { group: 'jwttokendecode', errorCode: 'INVALID_PARAMS', message: 'Invalid JWT format. Please paste the full token.' },
  { group: '',               errorCode: 'PARSE_FAIL',     message: 'Could not decode this token. It may be corrupted.' },
]

export const MISC_GROUP_ERRORS: GroupErrorRow[] = [
  { group: 'imei',       errorCode: 'INVALID_PARAMS', message: 'Invalid IMEI. It must be 15 digits.' },
  { group: '',           errorCode: 'NOT_FOUND',      message: 'No information found for this IMEI.' },
  { group: '',           errorCode: 'SERVER_DOWN',    message: 'IMEI lookup service is unavailable right now.' },
  { group: 'craftlands', errorCode: 'INVALID_PARAMS', message: 'Invalid map code or Region. Please check and try again.' },
  { group: '',           errorCode: 'NOT_FOUND',      message: 'Map not found. Check the map code and Region.' },
  { group: '',           errorCode: 'SERVER_DOWN',    message: 'Craftland server is unavailable right now. Please try again later.' },
  { group: '',           errorCode: 'PARSE_FAIL',     message: 'Could not read map data. Please try again.' },
]
