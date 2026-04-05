import {
	type SettingsQuery,
	type SettingsQueryVariables,
	SettingsDocument,
} from '@/__generated__/shopify/shopify'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useSettings = async () => {
	const { data } = await apolloClient.query<
		SettingsQuery,
		SettingsQueryVariables
	>({
		query: SettingsDocument,
	})

	return {
		data,
	}
}
