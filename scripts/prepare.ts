import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { globbySync } from 'globby'
import { basename, dirname, extname, join } from 'path'
import { default as rehypeSanitize } from 'rehype-sanitize'
import rehypeStringify from 'rehype-stringify'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { VFile } from 'vfile'
import { matter } from 'vfile-matter'

type RouteData = {
  thumbnail: string | null
  title: string
  created: string
}

type FrontmatterData = {
  thumbnail?: unknown
}

declare module 'vfile' {
  interface DataMap {
    matter: FrontmatterData
  }
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkFrontmatter, ['yaml', 'toml'])
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeStringify)

export function mdToHtmlFragment(path: string) {
  if (!existsSync(path)) {
  }
  const file = new VFile(readFileSync(path))
  matter(file)

  return {
    matter: file.data.matter,
    content: processor.processSync(file.value.toString()).toString(),
  }
}

const ROOT_DIR = process.cwd()
const CONTENT_SRC_DIR = join(ROOT_DIR, 'content', 'content')
const PUB_DIR = join(ROOT_DIR, 'public')
const CONTENT_DEST_DIR = join(PUB_DIR, 'content')

function main() {
  if (existsSync(CONTENT_DEST_DIR)) {
    rmSync(CONTENT_DEST_DIR, { recursive: true, force: true })
  }

  if (!existsSync(CONTENT_DEST_DIR)) {
    mkdirSync(CONTENT_DEST_DIR, { recursive: true })
  }

  const routeData: Record<string, RouteData> = {}

  for (const entry of globbySync(`./**/*.md`, {
    cwd: CONTENT_SRC_DIR,
    onlyFiles: true,
    stats: true,
  })) {
    const htmlData = mdToHtmlFragment(join(CONTENT_SRC_DIR, entry.path))

    let thumbnail: string | null = null
    if (typeof htmlData.matter?.thumbnail === 'string') {
      thumbnail = htmlData.matter?.thumbnail
    }
    const rawName = basename(entry.dirent.name, extname(entry.dirent.name))

    routeData[entry.path] = {
      created: entry.stats?.ctime.toDateString() ?? '',
      thumbnail,
      title: rawName,
    }

    const destPath = join(CONTENT_DEST_DIR, entry.path)
    const destDir = dirname(destPath)

    if (!existsSync(destDir)) {
      mkdirSync(destDir, { recursive: true })
    }

    writeFileSync(join(destDir, `${rawName}.html`), htmlData.content, {
      flush: true,
      flag: 'w+',
    })
  }

  writeFileSync(
    join(CONTENT_DEST_DIR, 'content-map.json'),
    JSON.stringify(routeData),
    {
      flag: 'w+',
    },
  )
}

main()
