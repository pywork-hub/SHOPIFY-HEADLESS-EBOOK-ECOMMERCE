const ATTRIBUTE_MAP: Record<string, string> = {
	class: 'className',
	for: 'htmlFor',
	tabindex: 'tabIndex',
	colspan: 'colSpan',
	rowspan: 'rowSpan',
	maxlength: 'maxLength',
	minlength: 'minLength',
	cellpadding: 'cellPadding',
	cellspacing: 'cellSpacing',
	frameborder: 'frameBorder',
}

const BOOLEAN_ATTRIBUTES = new Set([
	'allowFullScreen',
	'async',
	'autoFocus',
	'autoPlay',
	'checked',
	'controls',
	'default',
	'defer',
	'disabled',
	'formNoValidate',
	'hidden',
	'loop',
	'multiple',
	'muted',
	'noValidate',
	'open',
	'readOnly',
	'required',
	'reversed',
	'scoped',
	'selected',
	'playsInline',
])

export const parseAttributes = (attrs: Record<string, string>) => {
	const jsxAttrs: Record<string, any> = {}

	Object.entries(attrs).forEach(([key, value]) => {
		if (value === null || value === undefined) return

		let jsxKey = ATTRIBUTE_MAP[key.toLowerCase()] || key

		if (BOOLEAN_ATTRIBUTES.has(jsxKey)) {
			jsxAttrs[jsxKey] = value === '' || value === 'true'
		} else if (!isNaN(Number(value)) && value.trim() !== '') {
			jsxAttrs[jsxKey] = Number(value)
		} else {
			jsxAttrs[jsxKey] = value
		}
	})

	return jsxAttrs
}
