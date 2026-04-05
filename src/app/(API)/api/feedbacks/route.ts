import { API_BASE } from '@/base/api/api.base'
import type { NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
	const { searchParams } = new URL(req.url)

	const judgemeId = searchParams.get('judgemeId')
	const page = Number(searchParams.get('page') || 2)

	if (!judgemeId) {
		return new Response(JSON.stringify({ feedbacks: [] }), { status: 400 })
	}

	try {
		const response = await fetch(API_BASE.JUDGEME.REVIEWS(judgemeId, page))

		if (!response.ok) {
			return new Response(JSON.stringify({ feedbacks: [] }), {
				status: response.status,
			})
		}

		const data = await response.json()

		return new Response(JSON.stringify(data), { status: 200 })
	} catch (error) {
		return new Response(JSON.stringify({ feedbacks: [] }), { status: 500 })
	}
}
