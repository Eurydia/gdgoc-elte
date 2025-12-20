import { readFileSync } from 'fs'
import { default as rehypeSanitize } from 'rehype-sanitize'
import rehypeStringify from 'rehype-stringify'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { VFile } from 'vfile'
import { matter } from 'vfile-matter'

declare module 'vfile' {
  interface DataMap {
    matter: Frontmatter
  }
}

type Frontmatter = Record<string, unknown>

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkFrontmatter, ['yaml', 'toml'])
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeStringify)

export async function markdownToHtmlFragment(path: string) {
  const file = new VFile(readFileSync(path))
  matter(file)
  const htmlContent = processor.processSync(file.value)
  console.debug(String(htmlContent))
}

markdownToHtmlFragment(process.argv[2])
