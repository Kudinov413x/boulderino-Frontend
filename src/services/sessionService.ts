import { api } from '@/services/api'
import type { components } from '@/types/schema'

type SessionCreateDTO = components['schemas']['SessionCreateDTO']

type SessionUpdateDTO = components['schemas']['SessionUpdateDTO']

type SessionResponseDTO = components['schemas']['SessionResponseDTO']

type SessionDetailsResponseDTO = components['schemas']['SessionDetailsResponseDTO']

export function getSessions(): Promise<SessionResponseDTO[]> {
  return api.get<SessionResponseDTO[]>('/sessions')
}

export function getSession(id: number): Promise<SessionResponseDTO> {
  return api.get<SessionResponseDTO>(`/sessions/${id}`)
}

export function createSession(request: SessionCreateDTO): Promise<SessionResponseDTO> {
  return api.post<SessionResponseDTO>('/sessions', request)
}

export function updateSession(id: number, request: SessionUpdateDTO): Promise<SessionResponseDTO> {
  return api.put<SessionResponseDTO>(`/sessions/${id}`, request)
}

export function deleteSession(id: number): Promise<void> {
  return api.delete<void>(`/sessions/${id}`)
}

export function getSessionDetails(sessionId: number): Promise<SessionDetailsResponseDTO[]> {
  return api.get<SessionDetailsResponseDTO[]>(`/sessions/${sessionId}/details`)
}

export function getTodaySessions(): Promise<SessionResponseDTO[]> {
  return api.get<SessionResponseDTO[]>('/sessions/today')
}

export function resetSessionName(sessionId: number): Promise<SessionResponseDTO> {
  return api.put<SessionResponseDTO>(`/sessions/${sessionId}/reset-name`)
}

export async function getLatestSession(): Promise<SessionResponseDTO | null> {
  const session = await api.get<SessionResponseDTO | undefined>('/sessions/latest')

  return session ?? null
}

export function getSessionsByBoulder(boulderId: number): Promise<SessionResponseDTO[]> {
  return api.get<SessionResponseDTO[]>(`/sessions/boulder/${boulderId}`)
}
