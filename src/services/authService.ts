import { api } from '@/services/api'
import type { components } from '@/types/schema'

type LoginRequestDTO = components['schemas']['LoginRequestDTO']

type LoginResponseDTO = components['schemas']['LoginResponseDTO']

type RegisterRequestDTO = components['schemas']['RegisterRequestDTO']

type UserResponseDTO = components['schemas']['UserResponseDTO']

export async function login(request: LoginRequestDTO): Promise<LoginResponseDTO> {
  try {
    return await api.post<LoginResponseDTO>('/api/auth/login', request)
  } catch (error) {
    if (error instanceof Error && error.message === 'API-Fehler: 401') {
      throw new Error('E-Mail oder Passwort ist falsch.')
    }

    throw new Error(
      `Login fehlgeschlagen: ${error instanceof Error ? error.message : 'Unbekannter Fehler'}`,
    )
  }
}

export async function register(request: RegisterRequestDTO): Promise<UserResponseDTO> {
  try {
    return await api.post<UserResponseDTO>('/api/auth/register', request)
  } catch (error) {
    if (error instanceof Error && error.message === 'API-Fehler: 409') {
      throw new Error('Diese E-Mail-Adresse ist bereits registriert.')
    }

    throw new Error(
      `Registrierung fehlgeschlagen: ${error instanceof Error ? error.message : 'Unbekannter Fehler'}`,
    )
  }
}
