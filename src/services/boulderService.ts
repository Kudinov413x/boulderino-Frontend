import { api } from '@/services/api'
import type { components } from '@/types/schema'

type BoulderCreateDTO = components['schemas']['BoulderCreateDTO']

type BoulderResponseDTO = components['schemas']['BoulderResponseDTO']

export function getBoulders(): Promise<BoulderResponseDTO[]> {
  return api.get<BoulderResponseDTO[]>('/boulders')
}

export function createBoulder(request: BoulderCreateDTO): Promise<BoulderResponseDTO> {
  return api.post<BoulderResponseDTO>('/boulders', request)
}

export function updateBoulder(id: number, data: BoulderCreateDTO): Promise<BoulderResponseDTO> {
  return api.put<BoulderResponseDTO>(`/boulders/${id}`, data)
}

export function deleteBoulder(id: number): Promise<void> {
  return api.delete<void>(`/boulders/${id}`)
}
