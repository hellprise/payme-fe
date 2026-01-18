import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { EnumToken } from './shared/lib/cookie'
import { authRoutes as authRoutesModel, dashboardRoutes } from './shared/model/routes'

const protectedRoutes = ['/dashboard']
const authRoutes = ['/auth/login', '/auth/register']

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl

	const accessToken = request.cookies.get(EnumToken.ACCESS_TOKEN)?.value ?? null
	const refreshToken = request.cookies.get(EnumToken.REFRESH_TOKEN)?.value ?? null

	const isAuthenticated = !!accessToken && !!refreshToken

	// INFO: if user is not authenticated and trying to access a protected route, redirect to login
	if (!isAuthenticated && protectedRoutes.includes(pathname)) {
		const loginUrl = request.nextUrl.clone()
		loginUrl.pathname = authRoutesModel.login

		return NextResponse.redirect(loginUrl)
	}

	// INFO: if user is authenticated and trying to access a public route, redirect to dashboard
	if (isAuthenticated && authRoutes.includes(pathname)) {
		const dashboardUrl = request.nextUrl.clone()
		dashboardUrl.pathname = dashboardRoutes.root

		return NextResponse.redirect(dashboardUrl)
	}

	return NextResponse.next()
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
	matcher: ['/dashboard', '/auth/:path*']
}
