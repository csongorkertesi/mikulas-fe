import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { childrenApi, type CreateChildData } from '../services/api'

function AddChild() {
  const [formData, setFormData] = useState<CreateChildData>({
    name: '',
    address: '',
    good: true,
  })

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const createMutation = useMutation({
    mutationFn: childrenApi.create,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['children'] })
      navigate(`/children/${data.id}`)
    },
    onError: (error) => {
      console.error('Failed to create child:', error)
      alert('Hiba a gyerek létrehozása során')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate(formData)
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Gyerek hozzáadása (debug)</h1>
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Név</label>
              <input
                type="text"
                className="form-control"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Cím</label>
              <input
                type="text"
                className="form-control"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={formData.good}
                  onChange={(e) => setFormData({ ...formData, good: e.target.checked })}
                  id="goodCheck"
                />
                <label className="form-check-label" htmlFor="goodCheck">
                  Jó volt
                </label>
              </div>
            </div>
            <button type="submit" className="btn btn-success" disabled={createMutation.isPending}>
              {createMutation.isPending ? 'Létrehozás...' : 'Gyerek létrehozása'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddChild

