import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { globbySync } from 'globby'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { dirname, join } from 'path'
import { default as rehypeSanitize } from 'rehype-sanitize'
import rehypeStringify from 'rehype-stringify'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { default as rehypeDocument } from 'rehype-document'
import { unified } from 'unified'
import { VFile } from 'vfile'
import { matter } from 'vfile-matter'

type RouteData = {
  thumbnail: string
  title: string
  created: string
  path: string[]
}

type FrontmatterData = {
  thumbnail?: unknown
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkFrontmatter, ['yaml', 'toml'])
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeDocument)
  .use(rehypeStringify)

function getFirstCommitedDate(path: string) {
  const stdout = execFileSync(
    'git',
    [
      '-C',
      'content',
      'log',
      '--diff-filter=A',
      '--reverse',
      '--pretty=format:%cI',
      '--',
      `content/${path}`,
    ],
    {
      encoding: 'utf-8', // returns string
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  )
  return stdout.split('\n').pop()
}

function mdToHtmlFragment(path: string) {
  if (!existsSync(path)) {
  }
  const file = new VFile(readFileSync(path))
  matter(file)

  return {
    matter: file.data.matter as FrontmatterData,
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
    ignore: ['**/__*', '**/__*/**'],
    cwd: CONTENT_SRC_DIR,
    onlyFiles: true,
    stats: true,
  })) {
    const commitDate = getFirstCommitedDate(entry.path)
    if (commitDate === undefined) {
      continue
    }

    const htmlData = mdToHtmlFragment(join(CONTENT_SRC_DIR, entry.path))
    const thumbnail = htmlData.matter?.thumbnail
    if (typeof thumbnail !== 'string') {
      continue
    }

    const { dir, name } = path.parse(entry.path)

    routeData[join(dir, `${name}.html`).replaceAll(path.sep, '/')] = {
      thumbnail,
      created: commitDate,
      title: name,
      path: join(dir, name).split(path.sep),
    }

    const destPath = join(CONTENT_DEST_DIR, entry.path)
    const destDir = dirname(destPath)

    if (!existsSync(destDir)) {
      mkdirSync(destDir, { recursive: true })
    }

    writeFileSync(join(destDir, `${name}.html`), htmlData.content, {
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
