const API_BASE_URL = 'http://localhost:3000'

export interface Child {
  id: number
  name: string
  address: string
  good: boolean
  toys: Toy[]
}

export interface Toy {
  id: number
  name: string
  material: 'wood' | 'metal' | 'plastic' | 'other'
  weight: number
  childId: number | null
}

export interface CreateChildData {
  name: string
  address: string
  good?: boolean
}

export interface UpdateChildData {
  name?: string
  address?: string
  good?: boolean
}

export interface CreateToyData {
  name: string
  material: 'wood' | 'metal' | 'plastic' | 'other'
  weight: number
}

export interface UpdateToyData {
  name?: string
  material?: 'wood' | 'metal' | 'plastic' | 'other'
  weight?: number
}

export const childrenApi = {
  getAll: async (): Promise<Child[]> => {
    const response = await fetch(`${API_BASE_URL}/children`)
    if (!response.ok) throw new Error('Failed to fetch children')
    return response.json()
  },

  getById: async (id: number): Promise<Child> => {
    const response = await fetch(`${API_BASE_URL}/children/${id}`)
    if (!response.ok) throw new Error('Failed to fetch child')
    return response.json()
  },

  create: async (data: CreateChildData): Promise<Child> => {
    const response = await fetch(`${API_BASE_URL}/children`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to create child')
    return response.json()
  },

  update: async (id: number, data: UpdateChildData): Promise<Child> => {
    const response = await fetch(`${API_BASE_URL}/children/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to update child')
    return response.json()
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/children/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete child')
  },

  linkToy: async (childId: number, toyId: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/children/${childId}/toys/${toyId}`, {
      method: 'PUT',
    })
    if (!response.ok) throw new Error('Failed to link toy')
  },

  unlinkToy: async (childId: number, toyId: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/children/${childId}/toys/${toyId}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to unlink toy')
  },
}

export const toysApi = {
  getAll: async (): Promise<Toy[]> => {
    const response = await fetch(`${API_BASE_URL}/toys`)
    if (!response.ok) throw new Error('Failed to fetch toys')
    return response.json()
  },

  getById: async (id: number): Promise<Toy> => {
    const response = await fetch(`${API_BASE_URL}/toys/${id}`)
    if (!response.ok) throw new Error('Failed to fetch toy')
    return response.json()
  },

  create: async (data: CreateToyData): Promise<Toy> => {
    const response = await fetch(`${API_BASE_URL}/toys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to create toy')
    return response.json()
  },

  update: async (id: number, data: UpdateToyData): Promise<Toy> => {
    const response = await fetch(`${API_BASE_URL}/toys/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to update toy')
    return response.json()
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/toys/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete toy')
  },
}

