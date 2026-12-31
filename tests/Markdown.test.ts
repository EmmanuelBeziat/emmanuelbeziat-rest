import { describe, it, expect, vi } from 'vitest'
import Markdown from '../src/classes/Markdown.js'

describe('Markdown Class', () => {
	it('renders basic markdown correctly', () => {
		const input = '# Titre\n\nParagraphe de texte'
		const output = Markdown.renderMarkdown(input)

		expect(output).toContain('<h1')
		expect(output).toContain('</h1>')
		expect(output).toContain('<p>')
		expect(output).toContain('Paragraphe de texte')
	})

	it('renders code blocks with syntax highlighting', () => {
		const input = '```javascript\nconst x = 1;\n```'
		const output = Markdown.renderMarkdown(input)

		expect(output).toContain('<pre>')
		expect(output).toContain('<code class="language-javascript">')
		expect(output).toContain('const')
		expect(output).toContain('1')
	})

	it('loads a Prism language on first use', () => {
		const output = Markdown.renderMarkdown('```yaml\nkey: value\n```')

		expect(output).toContain('<code class="language-yaml">')
		expect(output).toContain('class="token')
	})

	it('escapes code blocks with an unknown or missing language', () => {
		vi.spyOn(console, 'warn').mockImplementation(() => {})

		expect(Markdown.renderMarkdown('```nope\n<b>\n```')).toContain('<code class="language-nope">&lt;b&gt;')
		expect(Markdown.renderMarkdown('```\n<b>\n```')).toContain('<pre><code>&lt;b&gt;')
	})

	it('generates anchor links for headings', () => {
		const input = '## My Section'
		const output = Markdown.renderMarkdown(input)

		expect(output).toContain('id="my-section"')
		expect(output).toContain('href="#my-section"')
	})

	it('applies custom attributes to elements', () => {
		const input = '# Title {.my-class}'
		const output = Markdown.renderMarkdown(input)

		expect(output).toContain('class="my-class"')
	})

	it('converts arrow notation to HTML entities', () => {
		const input = '-->'
		const output = Markdown.renderMarkdown(input)

		expect(output).toContain('→')
	})

	it('adds loading="lazy" to images', () => {
		const input = '![alt text](image.jpg)'
		const output = Markdown.renderMarkdown(input)

		expect(output).toContain('loading="lazy"')
	})
})
