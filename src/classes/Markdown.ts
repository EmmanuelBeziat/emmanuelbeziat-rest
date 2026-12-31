import slug from 'slug'
import MarkdownIt, { type MarkdownItOptions, type MarkdownIt as MarkdownItInstance } from 'markdown-it'
import MarkdownItAttrs from 'markdown-it-attrs'
import MarkdownItBlockEmbed from 'markdown-it-block-embed'
import MarkdownItAnchor from 'markdown-it-anchor'
import MarkdownItSmartArrows from 'markdown-it-smartarrows'
import MarkdownItLazyLoading from 'markdown-it-image-lazy-loading'
import Prism from 'prismjs'
import loadLanguages from 'prismjs/components/index.js'

/**
 * Highlights a code block with Prism, loading the language on first use
 * @param code Raw code to highlight
 * @param lang Language of the code block
 * @returns Highlighted HTML, or an empty string to let markdown-it escape the code when Prism doesn't know the language
 */
const highlight = (code: string, lang: string): string => {
	if (lang && !Prism.languages[lang]) {
		loadLanguages(lang)
	}
	const grammar = Prism.languages[lang]
	return grammar ? Prism.highlight(code, grammar, lang) : ''
}

/**
 * Markdown renderer configured with the markdown-it plugins
 */
class Markdown {
	private md: MarkdownItInstance

	constructor () {
		const markdownItOptions: MarkdownItOptions = {
			html: true,
			breaks: true,
			langPrefix: 'language-',
			typographer: true,
			highlight
		}

		const blockEmbedOptions = {
			containerClassName: 'video',
			serviceClassPrefix: 'video--',
			outputPlayerSize: false,
			allowFullScreen: true
		}

		const anchorOptions = {
			permalink: MarkdownItAnchor.permalink.headerLink({
				symbol: '<span class="anchor">🔗 <span class="visually-hidden">Permalien</span></span>'
			}),
			slugify: (value: string) => slug(value).toLowerCase()
		}

		const md = new MarkdownIt(markdownItOptions)
			.use(MarkdownItAttrs as unknown as (md: MarkdownItInstance) => void)
			.use(MarkdownItLazyLoading)
			.use(MarkdownItBlockEmbed, blockEmbedOptions)
			.use(MarkdownItAnchor, anchorOptions)
			.use(MarkdownItSmartArrows)

		this.md = md
	}

	/**
	 * Renders the given markdown string to HTML
	 * @param {string} value Markdown string to be rendered
	 * @returns {string} Rendered HTML string
	 */
	renderMarkdown (value: string): string {
		return this.md.render(value)
	}
}

export default new Markdown()
