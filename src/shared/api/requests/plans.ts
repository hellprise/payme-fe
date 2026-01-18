import { api } from '../instance'
import type { PlanResponse } from '../types'

export const getPlans = async () => {
	return await api.get<PlanResponse[]>('/plans').then(res => res.data)
}
