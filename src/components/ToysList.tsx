import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toysApi, type Toy, type CreateToyData } from '../services/api'

function ToysList() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<CreateToyData>({
    name: '',
    material: 'wood',
    weight: 0,
  })

  const queryClient = useQueryClient()

  const { data: toys, isLoading, error } = useQuery<Toy[]>({
    queryKey: ['toys'],
    queryFn: toysApi.getAll,
  })

  const createMutation = useMutation({
    mutationFn: toysApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['toys'] })
      setShowForm(false)
      setFormData({ name: '', material: 'wood', weight: 0 })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: toysApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['toys'] })
      queryClient.invalidateQueries({ queryKey: ['children'] })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate(formData)
  }

  if (isLoading) return <div className="text-center p-4">Betöltés...</div>
  if (error) return <div className="alert alert-danger">Hiba a játékok betöltése során</div>

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Játékok</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Mégse' : 'Új játék létrehozása'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Új játék létrehozása</h5>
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
                <label className="form-label">Anyag</label>
                <select
                  className="form-select"
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value as CreateToyData['material'] })}
                  required
                >
                  <option value="wood">wood</option>
                  <option value="metal">metal</option>
                  <option value="plastic">plastic</option>
                  <option value="other">other</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Súly (kg)</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) || 0 })}
                  required
                  min="0"
                />
              </div>
              <button type="submit" className="btn btn-success">
                Játék létrehozása
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="row">
        {toys?.map((toy) => (
          <div key={toy.id} className="col-md-6 col-lg-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{toy.name}</h5>
                <p className="card-text">
                  <strong>Anyag:</strong> {toy.material}<br />
                  <strong>Súly:</strong> {toy.weight}kg<br />
                  <strong>Kérte:</strong> <a href={`/children/${toy.childId}`}>{toy.childId ? `Gyerek #${toy.childId}` : 'Senki'}</a>
                </p>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    if (window.confirm('Biztosan törölni szeretnéd ezt a játékot?')) {
                      deleteMutation.mutate(toy.id)
                    }
                  }}
                >
                  Törlés
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ToysList

