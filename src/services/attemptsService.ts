import { api } from '@/services/api'
import type { components } from '@/types/schema'

type AttemptsCreateDTO = components['schemas']['AttemptsCreateDTO']

type AttemptsResponseDTO = components['schemas']['AttemptsResponseDTO']

export function createAttempt(request: AttemptsCreateDTO): Promise<AttemptsResponseDTO> {
  return api.post<AttemptsResponseDTO>('/attempts', request)
}

export function updateAttempt(
  id: number,
  request: AttemptsResponseDTO,
): Promise<AttemptsResponseDTO> {
  return api.put<AttemptsResponseDTO>(`/attempts/${id}`, request)
}

export function deleteAttempt(id: number): Promise<void> {
  return api.delete<void>(`/attempts/${id}`)
}
