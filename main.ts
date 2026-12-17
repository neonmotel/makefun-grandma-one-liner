const fs = process.getBuiltinModule('node:fs')
const path = process.getBuiltinModule('node:path')

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output'
fs.mkdirSync(dir, { recursive: true })
fs.writeFileSync(
  path.join(dir, 'entry.txt'),
  'Sweetheart, your Alexa and I are friends now. She says you never call, so I’m setting her a plate. Love, Grandma',
  'utf8',
)
