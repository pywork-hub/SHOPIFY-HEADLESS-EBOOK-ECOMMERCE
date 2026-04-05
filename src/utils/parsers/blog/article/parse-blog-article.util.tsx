import type { ICurrentBlogArticle } from '@/shared/interfaces/metaobjects/blog/article/article.interface'
import { JSDOM } from 'jsdom'
import { parseAttributes } from '../../attributes/parse-attributes.util'

export const parseBlogArticle = ({ article }: ICurrentBlogArticle) => {
	const dom = new JSDOM(article.content.value)
	const doc = dom.window.document

	const blocks: any[] = []

	const getAttributes = (el: Element, exclude: string[] = []) => {
		const attributes: Record<string, string> = {}

		Array.from(el.attributes).forEach((attr) => {
			if (!exclude.includes(attr.name)) {
				attributes[attr.name] = attr.value
			}
		})

		return parseAttributes(attributes)
	}

	const handleCollection = (el: Element) => {
		const index = el.getAttribute('index')

		if (!index) return null

		const collection = article.collections?.references?.nodes[Number(index) - 1]

		if (!collection) return null

		return { collection }
	}

	const handleAccordion = (el: Element) => {
		const index = el.getAttribute('index')

		if (!index) return null

		const accordion = article.accordions?.references?.nodes[Number(index) - 1]

		if (!accordion) return null

		return { accordion }
	}

	const handleButton = (el: Element) => {
		const index = el.getAttribute('index')
		const variant = el.getAttribute('variant')

		if (!index) return null

		const button = article.buttons?.references?.nodes[Number(index) - 1]

		if (!button) return null

		return {
			variant: variant || 'simple',
			button,
			attributes: getAttributes(el, ['index', 'variant']),
		}
	}

	const handleFile = (el: Element) => {
		const index = el.getAttribute('index')

		if (!index) return null

		const file = article.files?.references?.nodes[Number(index) - 1]

		if (!file) return null

		return {
			file,
			attributes: getAttributes(el, ['index']),
		}
	}

	const traverse = (parent: Element) => {
		Array.from(parent.children).forEach((el) => {
			const tag = el.tagName.toLowerCase()
			let block: any = null

			if (['button', 'file', 'collection', 'accordion'].includes(tag)) {
				if (tag === 'button') block = handleButton(el)
				if (tag === 'file') block = handleFile(el)
				if (tag === 'collection') block = handleCollection(el)
				if (tag === 'accordion') block = handleAccordion(el)
				if (!block) return
				blocks.push({ type: tag, data: block })
			} else if (
				[
					'video',
					'img',
					'p',
					'blockquote',
					'iframe',
					'table',
					'div',
					'h1',
					'h2',
					'h3',
					'h4',
					'h5',
					'ul',
					'ol',
				].includes(tag)
			) {
				blocks.push({
					type: tag,
					content: tag !== 'img' ? el.innerHTML : '',
					attributes: getAttributes(el),
				})
			}
		})
	}

	traverse(doc.body)

	return blocks
}
