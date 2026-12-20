export type HttpMethod = 'GET' | 'POST'
export type Lang = 'curl' | 'python' | 'javascript' | 'php'

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue }

export interface RequestSpec {

  label?: string
  method: HttpMethod
  path: string

  query?: Record<string, string>

  headers?: Record<string, string>

  body?: Record<string, JsonValue>

  saveAs?: string
}

export const BASE_URL = 'https://freefireapi.cv'

export const LANGS: ReadonlyArray<{ id: Lang; label: string }> = [
  { id: 'curl', label: 'cURL' },
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'php', label: 'PHP' },
]

const KEY = 'YOUR_KEY'
const UID = '2579249340'
const CLAN = '3048889605'
const GUEST_UID = '4147917569'
const GUEST_PASS = '8415C426BBE3371DADD82F5B'
const BIO = 'FF Pro Player SiamBhau'

const get = (path: string, query: Record<string, string>, label?: string, saveAs?: string): RequestSpec => ({
  method: 'GET',
  path,
  query,
  ...(label ? { label } : {}),
  ...(saveAs ? { saveAs } : {}),
})

const post = (path: string, body: Record<string, JsonValue>, label?: string, headers?: Record<string, string>): RequestSpec => ({
  method: 'POST',
  path,
  query: { key: KEY },
  body,
  ...(label ? { label } : {}),
  ...(headers ? { headers } : {}),
})

const player = (path: string, saveAs?: string): RequestSpec[] => [
  get(path, { uid: UID, region: 'BD', key: KEY }, undefined, saveAs),
]

export const EXAMPLES: Record<string, RequestSpec[]> = {

  '/accesstojwt/token': [
    get('/accesstojwt/token', { access_token: 'YOUR_ACCESS_TOKEN', key: KEY }, 'Via Access Token'),
    get('/accesstojwt/token', { uid: GUEST_UID, password: GUEST_PASS, key: KEY }, 'Via UID + Password'),
  ],
  '/accesstojwt/get_jwt': [
    get('/accesstojwt/get_jwt', { access_token: 'YOUR_ACCESS_TOKEN', key: KEY }, 'Via Access Token'),
    get('/accesstojwt/get_jwt', { guest_uid: 'YOUR_UID', guest_password: 'YOUR_PASSWORD', key: KEY }, 'Via Guest UID'),
  ],

  '/additem/additem': [
    get('/additem/additem', { items: '211050001,214050001,208050001', jwt: 'YOUR_JWT', key: KEY }),
  ],

  '/bancheck/bancheck': [get('/bancheck/bancheck', { uid: UID, key: KEY })],

  '/bind/bind_info': [get('/bind/bind_info', { access_token: 'YOUR_ACCESS_TOKEN', key: KEY })],
  '/bind/addbind': [
    post('/bind/addbind', { access_token: 'YOUR_TOKEN', email: 'new@gmail.com', step: 1 }, 'Step 1 · Send OTP'),
    post('/bind/addbind', { access_token: 'YOUR_TOKEN', email: 'new@gmail.com', otp: '123456', step: 2 }, 'Step 2 · Verify OTP'),
    post(
      '/bind/addbind',
      { access_token: 'YOUR_TOKEN', email: 'new@gmail.com', verifier_token: 'FROM_STEP_2', security_code: '123456', step: 3 },
      'Step 3 · Create request',
    ),
  ],
  '/bind/changebind': [
    post('/bind/changebind', { access_token: 'YOUR_TOKEN', old_email: 'old@gmail.com', step: 1 }, 'Step 1'),
    post('/bind/changebind', { access_token: 'YOUR_TOKEN', old_email: 'old@gmail.com', otp_old: '123456', step: 2 }, 'Step 2'),
    post('/bind/changebind', { access_token: 'YOUR_TOKEN', new_email: 'new@gmail.com', step: 3 }, 'Step 3'),
    post('/bind/changebind', { access_token: 'YOUR_TOKEN', new_email: 'new@gmail.com', otp_new: '654321', step: 4 }, 'Step 4'),
    post(
      '/bind/changebind',
      {
        access_token: 'YOUR_TOKEN',
        new_email: 'new@gmail.com',
        identity_token: 'FROM_STEP_2',
        verifier_token: 'FROM_STEP_4',
        step: 5,
      },
      'Step 5',
    ),
  ],
  '/bind/unbind': [
    post('/bind/unbind', { access_token: 'YOUR_TOKEN', email: 'bound@gmail.com', step: 1 }, 'Step 1'),
    post('/bind/unbind', { access_token: 'YOUR_TOKEN', email: 'bound@gmail.com', otp: '123456', step: 2 }, 'Step 2'),
    post('/bind/unbind', { access_token: 'YOUR_TOKEN', identity_token: 'FROM_STEP_2', step: 3 }, 'Step 3'),
  ],
  '/bind/cancelbind': [post('/bind/cancelbind', { access_token: 'YOUR_TOKEN' })],
  '/bind/platform_info': [get('/bind/platform_info', { access_token: 'YOUR_ACCESS_TOKEN', key: KEY })],
  '/bind/revoke': [get('/bind/revoke', { access_token: 'YOUR_ACCESS_TOKEN', key: KEY })],

  '/banner/profile': player('/banner/profile', 'banner.png'),

  '/eattojwt/eat': [get('/eattojwt/eat', { eat_token: 'YOUR_EAT_TOKEN', key: KEY })],

  '/freefireinfo/bhau': player('/freefireinfo/bhau'),
  '/freefireinfo/stats': [
    get('/freefireinfo/stats', { uid: UID, region: 'BD', key: KEY }, 'Default'),
    get('/freefireinfo/stats', { uid: UID, region: 'BD', gamemode: 'br', matchmode: 'RANKED', key: KEY }, 'BR · Ranked'),
    get('/freefireinfo/stats', { uid: UID, region: 'BD', gamemode: 'cs', matchmode: 'RANKED', key: KEY }, 'CS · Ranked'),
  ],
  '/freefireinfo/bhau2': player('/freefireinfo/bhau2'),
  '/freefireinfo/bhau3': player('/freefireinfo/bhau3'),
  '/freefireinfo/levelinfo': player('/freefireinfo/levelinfo'),

  '/friends/friend_action': [
    get('/friends/friend_action', { jwt: 'YOUR_JWT', uid: 'TARGET_UID', action: 'add', key: KEY }, 'Add friend'),
    get('/friends/friend_action', { jwt: 'YOUR_JWT', uid: 'TARGET_UID', action: 'remove', key: KEY }, 'Remove friend'),
  ],
  '/friends/list': [get('/friends/list', { jwt: 'YOUR_JWT', key: KEY })],
  '/friends/addstar': [get('/friends/addstar', { jwt: 'YOUR_JWT', uid: 'TARGET_UID', key: KEY })],
  '/friends/removestar': [get('/friends/removestar', { jwt: 'YOUR_JWT', uid: 'TARGET_UID', key: KEY })],
  '/friends/setalias': [get('/friends/setalias', { jwt: 'YOUR_JWT', uid: 'TARGET_UID', alias: 'BestBro', key: KEY })],
  '/friends/removealias': [get('/friends/removealias', { jwt: 'YOUR_JWT', uid: 'TARGET_UID', key: KEY })],

  '/guild/info': [get('/guild/info', { clan_id: CLAN, key: KEY })],
  '/guild/join': [
    get('/guild/join', { clan_id: CLAN, jwt: 'YOUR_JWT', key: KEY }, 'Via JWT'),
    get('/guild/join', { clan_id: CLAN, uid: 'YOUR_UID', pass: 'YOUR_PASSWORD', key: KEY }, 'Via UID + Password'),
  ],
  '/guild/leave': [get('/guild/leave', { clan_id: CLAN, jwt: 'YOUR_JWT', key: KEY })],
  '/guild/create': [
    post(
      '/guild/create',
      {
        guild_name: 'MyGuild',
        slogan: 'Best Guild BD',
        payment: 1,
        auto_approval: 2,
        avatar: 10,
        tags: [1, 4, 13],
        min_level: 20,
      },
      undefined,
      { Authorization: 'Bearer YOUR_JWT' },
    ),
  ],

  '/jwttokendecode/decode': [get('/jwttokendecode/decode', { token: 'YOUR_JWT_TOKEN', key: KEY })],

  '/longbio/bio_upload': [
    get('/longbio/bio_upload', { bio: BIO, jwt: 'YOUR_JWT', key: KEY }, 'Via JWT'),
    get('/longbio/bio_upload', { bio: BIO, uid: 'YOUR_UID', pass: 'YOUR_PASSWORD', key: KEY }, 'Via UID + Password'),
    get('/longbio/bio_upload', { bio: BIO, access: 'YOUR_ACCESS_TOKEN', key: KEY }, 'Via Access Token'),
  ],

  '/namechanger/name': [get('/namechanger/name', { token: 'YOUR_JWT', name: 'SiamBhau', key: KEY })],

  '/outfits/outfit': player('/outfits/outfit', 'outfit.png'),
  '/outfits/outfit2': player('/outfits/outfit2', 'outfit2.png'),

  '/craftlands/info': [get('/craftlands/info', { map_code: 'ABC123', region: 'BD', lang: 'en', key: KEY })],
  '/craftlands/map_details': [get('/craftlands/map_details', { map_code: 'ABC123', region: 'BD', lang: 'en', key: KEY })],

  '/dynamicduo/dynamicduo': player('/dynamicduo/dynamicduo'),

  '/loginhistory/history': [get('/loginhistory/history', { jwt: 'YOUR_JWT', key: KEY })],

  '/wish/wishlist': player('/wish/wishlist'),

  '/walletinfo/wallet': [get('/walletinfo/wallet', { token: 'YOUR_JWT_OR_ACCESS_TOKEN', key: KEY })],

  '/jwtgenerate/generate': [
    get('/jwtgenerate/generate', { uid: GUEST_UID, password: GUEST_PASS, key: KEY }, 'Via UID + Password'),
    get('/jwtgenerate/generate', { access_token: 'YOUR_ACCESS_TOKEN', key: KEY }, 'Via Access Token'),
  ],

  '/passhistory/history': player('/passhistory/history'),
  '/passhistory/ep': player('/passhistory/ep'),
  '/passhistory/bp': player('/passhistory/bp'),
  '/passhistory/epalbum': [
    get('/passhistory/epalbum', { uid: UID, region: 'BD', key: KEY }, 'PNG (default)', 'ep_album.png'),
    get('/passhistory/epalbum', { uid: UID, region: 'BD', format: 'webp', key: KEY }, 'WebP', 'ep_album.webp'),
  ],
  '/passhistory/bpalbum': [
    get('/passhistory/bpalbum', { uid: UID, region: 'BD', key: KEY }, 'PNG (default)', 'bp_album.png'),
    get('/passhistory/bpalbum', { uid: UID, region: 'BD', current: 'Normal', format: 'jpg', key: KEY }, 'JPG · Normal', 'bp_album.jpg'),
  ],
}

const entries = (rec?: Record<string, string>): Array<[string, string]> => Object.entries(rec ?? {})

const fullUrl = (spec: RequestSpec): string => `${BASE_URL}${spec.path}`

const queryString = (query?: Record<string, string>): string => {
  const parts = entries(query).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
  return parts.length ? `?${parts.join('&')}` : ''
}

const isScalar = (v: JsonValue): boolean => v === null || typeof v !== 'object'

const allHeaders = (spec: RequestSpec): Array<[string, string]> => {
  const h = entries(spec.headers)
  if (spec.body) h.push(['Content-Type', 'application/json'])
  return h
}

const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/

function jsonPretty(v: JsonValue, depth = 0): string {
  if (v === null || typeof v !== 'object') return JSON.stringify(v)
  const pad = '  '.repeat(depth + 1)
  const end = '  '.repeat(depth)
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]'
    if (v.every(isScalar)) return `[${v.map(x => JSON.stringify(x)).join(', ')}]`
    return `[\n${v.map(x => `${pad}${jsonPretty(x, depth + 1)}`).join(',\n')}\n${end}]`
  }
  const rows = Object.entries(v)
  if (rows.length === 0) return '{}'
  return `{\n${rows.map(([k, x]) => `${pad}${JSON.stringify(k)}: ${jsonPretty(x, depth + 1)}`).join(',\n')}\n${end}}`
}

const shDouble = (s: string): string => `"${s.replace(/[\\"$`]/g, '\\$&')}"`
const shSingle = (s: string): string => `'${s.replace(/'/g, `'\\''`)}'`

function curlSnippet(spec: RequestSpec): string {
  const args: string[] = []

  if (spec.method === 'GET') {
    args.push(`curl -G ${shDouble(fullUrl(spec))}`)
    for (const [k, v] of entries(spec.query)) args.push(`--data-urlencode ${shDouble(`${k}=${v}`)}`)
  } else {
    args.push(`curl -X POST ${shDouble(fullUrl(spec) + queryString(spec.query))}`)
    for (const [k, v] of allHeaders(spec)) args.push(`-H ${shDouble(`${k}: ${v}`)}`)
    if (spec.body) args.push(`-d ${shSingle(jsonPretty(spec.body))}`)
  }

  if (spec.saveAs) args.push(`--output ${shDouble(spec.saveAs)}`)
  return args.join(' \\\n  ')
}

function pyValue(v: JsonValue, depth = 0): string {
  if (v === null) return 'None'
  if (typeof v === 'boolean') return v ? 'True' : 'False'
  if (typeof v === 'number') return String(v)
  if (typeof v === 'string') return JSON.stringify(v)

  const pad = '    '.repeat(depth + 1)
  const end = '    '.repeat(depth)
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]'
    if (v.every(isScalar)) return `[${v.map(x => pyValue(x)).join(', ')}]`
    return `[\n${v.map(x => `${pad}${pyValue(x, depth + 1)}`).join(',\n')},\n${end}]`
  }
  const rows = Object.entries(v)
  if (rows.length === 0) return '{}'
  return `{\n${rows.map(([k, x]) => `${pad}${JSON.stringify(k)}: ${pyValue(x, depth + 1)}`).join(',\n')},\n${end}}`
}

const pyDict = (rec: Record<string, string>): string => pyValue(rec as Record<string, JsonValue>)

function pythonSnippet(spec: RequestSpec): string {
  const lines: string[] = ['import requests', '', `url = ${JSON.stringify(fullUrl(spec))}`]
  const args: string[] = ['url']

  if (spec.query) {
    lines.push(`params = ${pyDict(spec.query)}`)
    args.push('params=params')
  }
  if (spec.headers) {
    lines.push(`headers = ${pyDict(spec.headers)}`)
    args.push('headers=headers')
  }
  if (spec.body) {
    lines.push(`payload = ${pyValue(spec.body)}`)
    args.push('json=payload')
  }
  args.push(`timeout=${spec.saveAs ? 60 : 30}`)

  lines.push('', `response = requests.${spec.method.toLowerCase()}(${args.join(', ')})`)

  if (spec.saveAs) {
    lines.push(
      '',
      'if response.ok:',
      `    with open(${JSON.stringify(spec.saveAs)}, "wb") as f:`,
      '        f.write(response.content)',
      `    print("Saved ${spec.saveAs}")`,
      'else:',
      '    print(response.status_code, response.json())',
    )
  } else {
    lines.push('', 'print(response.status_code)', 'print(response.json())')
  }
  return lines.join('\n')
}

function jsValue(v: JsonValue, depth: number): string {
  if (v === null) return 'null'
  if (typeof v === 'boolean' || typeof v === 'number') return String(v)
  if (typeof v === 'string') return JSON.stringify(v)

  const pad = '  '.repeat(depth + 1)
  const end = '  '.repeat(depth)
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]'
    if (v.every(isScalar)) return `[${v.map(x => jsValue(x, depth)).join(', ')}]`
    return `[\n${v.map(x => `${pad}${jsValue(x, depth + 1)}`).join(',\n')},\n${end}]`
  }
  const rows = Object.entries(v)
  if (rows.length === 0) return '{}'
  const key = (k: string) => (IDENT.test(k) ? k : JSON.stringify(k))
  return `{\n${rows.map(([k, x]) => `${pad}${key(k)}: ${jsValue(x, depth + 1)}`).join(',\n')},\n${end}}`
}

function javascriptSnippet(spec: RequestSpec): string {

  const body: string[] = []

  if (spec.method === 'GET') {
    body.push(`const params = new URLSearchParams(${jsValue((spec.query ?? {}) as Record<string, JsonValue>, 0)});`, '')
    body.push(`const response = await fetch(\`${fullUrl(spec)}?\${params}\`);`)
  } else {
    const opts: string[] = [`method: "POST"`]
    const hdrs = allHeaders(spec)
    if (hdrs.length) {
      opts.push(`headers: {\n${hdrs.map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n')}\n  }`)
    }
    if (spec.body) opts.push(`body: JSON.stringify(${jsValue(spec.body, 1)})`)
    const url = JSON.stringify(fullUrl(spec) + queryString(spec.query))
    body.push(`const response = await fetch(${url}, {\n${opts.map(o => `  ${o}`).join(',\n')},\n});`)
  }

  if (spec.saveAs) {
    body.push(
      '',
      'if (!response.ok) {',
      '  console.log(response.status, await response.json());',
      '  return;',
      '}',
      '',
      'const { writeFile } = await import("node:fs/promises");',
      `await writeFile(${JSON.stringify(spec.saveAs)}, Buffer.from(await response.arrayBuffer()));`,
      `console.log("Saved ${spec.saveAs}");`,
    )
  } else {
    body.push('', 'const data = await response.json();', '', 'console.log(response.status, data);')
  }

  const indented = body
    .join('\n')
    .split('\n')
    .map(l => (l === '' ? '' : `  ${l}`))
    .join('\n')
  return `async function main() {\n${indented}\n}\n\nmain();`
}

const phpStr = (s: string): string => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

function phpValue(v: JsonValue, depth = 0): string {
  if (v === null) return 'null'
  if (typeof v === 'boolean') return v ? 'true' : 'false'
  if (typeof v === 'number') return String(v)
  if (typeof v === 'string') return phpStr(v)

  const pad = '    '.repeat(depth + 1)
  const end = '    '.repeat(depth)
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]'
    if (v.every(isScalar)) return `[${v.map(x => phpValue(x)).join(', ')}]`
    return `[\n${v.map(x => `${pad}${phpValue(x, depth + 1)}`).join(',\n')},\n${end}]`
  }
  const rows = Object.entries(v)
  if (rows.length === 0) return '[]'
  const width = Math.max(...rows.map(([k]) => phpStr(k).length))
  return `[\n${rows.map(([k, x]) => `${pad}${phpStr(k).padEnd(width)} => ${phpValue(x, depth + 1)}`).join(',\n')},\n${end}]`
}

function phpSnippet(spec: RequestSpec): string {
  const lines: string[] = ['<?php', '']

  if (spec.body) lines.push(`$payload = ${phpValue(spec.body)};`, '')

  const query = spec.query && Object.keys(spec.query).length ? spec.query : undefined
  lines.push(
    query
      ? `$url = ${phpStr(`${fullUrl(spec)}?`)} . http_build_query(${phpValue(query as Record<string, JsonValue>)});`
      : `$url = ${phpStr(fullUrl(spec))};`,
    '',
  )

  const opts: Array<[string, string]> = []
  if (spec.method === 'POST') opts.push(['CURLOPT_POST', 'true'])
  if (spec.body) opts.push(['CURLOPT_POSTFIELDS', 'json_encode($payload)'])
  const hdrs = allHeaders(spec)
  if (hdrs.length) {
    opts.push(['CURLOPT_HTTPHEADER', `[\n${hdrs.map(([k, v]) => `        ${phpStr(`${k}: ${v}`)},`).join('\n')}\n    ]`])
  }
  opts.push(['CURLOPT_RETURNTRANSFER', 'true'], ['CURLOPT_TIMEOUT', spec.saveAs ? '60' : '30'])
  const width = Math.max(...opts.map(([k]) => k.length))

  lines.push(
    '$ch = curl_init($url);',
    'curl_setopt_array($ch, [',
    ...opts.map(([k, v]) => `    ${k.padEnd(width)} => ${v},`),
    ']);',
    '',
    '$response = curl_exec($ch);',
    '',
    'if ($response === false) {',
    '    die("cURL error: " . curl_error($ch));',
    '}',
    '',
    '$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);',
    '',
  )

  if (spec.saveAs) {
    lines.push(
      'if ($status === 200) {',
      `    file_put_contents(${phpStr(spec.saveAs)}, $response);`,
      `    echo "Saved ${spec.saveAs}" . PHP_EOL;`,
      '} else {',
      '    echo $status . PHP_EOL;',
      '    print_r(json_decode($response, true));',
      '}',
    )
  } else {
    lines.push('echo $status . PHP_EOL;', 'print_r(json_decode($response, true));')
  }
  return lines.join('\n')
}

export function generateSnippet(lang: Lang, spec: RequestSpec): string {
  switch (lang) {
    case 'curl':
      return curlSnippet(spec)
    case 'python':
      return pythonSnippet(spec)
    case 'javascript':
      return javascriptSnippet(spec)
    case 'php':
      return phpSnippet(spec)
  }
}

export function getExamples(path: string): RequestSpec[] | undefined {
  return EXAMPLES[path]
}
