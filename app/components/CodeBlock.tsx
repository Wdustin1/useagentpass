import { codeToHtml } from 'shiki'

interface CodeBlockProps {
  code: string
  lang: string
}

export default async function CodeBlock({ code, lang }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang,
    theme: 'github-dark',
  })

  return (
    <div
      className="text-sm leading-relaxed font-mono overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
