import { IS_PRODUCTION } from '@/base/global/global.base'
import { getClaritySnippet } from '@/snippets/clarity/clarity.snippet'
import Script from 'next/script'
import type { FC } from 'react'

const Scripts: FC = () => {
	return (
		<>
			{IS_PRODUCTION && (
				<>
					<Script
						strategy="lazyOnload"
						dangerouslySetInnerHTML={{ __html: getClaritySnippet() }}
					/>
				</>
			)}
			<Script
				strategy="lazyOnload"
				src="https://cdn.shopify.com/extensions/7bc9bb47-adfa-4267-963e-cadee5096caf/inbox-1252/assets/shopifyChatV1Widget.js"
				type="module"
				async
				defer
				data-button-color="#000000"
				data-secondary-color="#FFFFFF"
				data-ternary-color="#000000"
				data-icon="chat_bubble"
				data-text="no_text"
				data-position="bottom_right"
				data-vertical-position="lowest"
				data-shop-id="osL6qCmjZlledDcZx_KC4v6dmyuLCw_Ng0o2PwvIL3U"
			/>
		</>
	)
}

export default Scripts
