import { IS_SERVER } from '@/base/global/global.base'
import { ApolloLink, HttpLink } from '@apollo/client'
import { onError } from '@apollo/client/link/error'
import { removeTypenameFromVariables } from '@apollo/client/link/remove-typename'
import toast from 'react-hot-toast'

const removeTypenameLink = removeTypenameFromVariables()

const errorLink = onError(({ graphQLErrors }) => {
	if (!IS_SERVER) {
		graphQLErrors?.forEach((error) => !IS_SERVER && toast.error(error.message))
	}
})

const shopifyLink = new HttpLink({
	uri: process.env.SHOPIFY_GRAPHQL_URL as string,
	headers: {
		'X-Shopify-Storefront-Access-Token': process.env.SHOPIFY_TOKEN as string,
		'Accept-Language': 'en-US',
	},
})

export const apolloLinks = ApolloLink.from([
	removeTypenameLink,
	errorLink,
	shopifyLink,
])
