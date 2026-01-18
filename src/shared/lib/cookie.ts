import Cookies from 'js-cookie'

import { IS_PROD_ENV } from '../model/environments'

export enum EnumToken {
	ACCESS_TOKEN = 'accessToken',
	REFRESH_TOKEN = 'refreshToken'
}

export const getAccessToken = (): string | null => {
	const accessToken = Cookies.get(EnumToken.ACCESS_TOKEN)
	return accessToken ?? null
}

export const saveToken = (token: string) => {
	Cookies.set(EnumToken.ACCESS_TOKEN, token, {
		domain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN,
		sameSite: IS_PROD_ENV ? 'strict' : 'lax',
		secure: IS_PROD_ENV,
		expires: 1
	})
}

export const removeToken = () => {
	Cookies.remove(EnumToken.ACCESS_TOKEN, { domain: process.env.NEXT_PUBLIC_COOKIE_DOMAIN })
}
