import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, Link } from 'react-router-dom'
import { childrenApi, toysApi } from '../services/api'

function ChildDetail() {
  const { id } = useParams<{ id: string }>()
  const childId = parseInt(id || '0')
  const queryClient = useQueryClient()

  const { data: child, isLoading } = useQuery({
    queryKey: ['children', childId],
    queryFn: () => childrenApi.getById(childId),
    enabled: !!childId,
  })

  const { data: allToys } = useQuery({
    queryKey: ['toys'],
    queryFn: toysApi.getAll,
  })

  const linkToyMutation = useMutation({
    mutationFn: (toyId: number) => childrenApi.linkToy(childId, toyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['children', childId] })
      queryClient.invalidateQueries({ queryKey: ['toys'] })
    },
    onError: (error) => {
      console.error('Failed to link toy:', error)
      alert('Hiba a játék kérésének rögzítése során')
    },
  })

  const unlinkToyMutation = useMutation({
    mutationFn: (toyId: number) => childrenApi.unlinkToy(childId, toyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['children', childId] })
      queryClient.invalidateQueries({ queryKey: ['toys'] })
    },
    onError: (error) => {
      console.error('Failed to unlink toy:', error)
      alert('Hiba a játék kérésének törlése során')
    },
  })

  const linkedToys = allToys?.filter((toy) => toy.childId === childId) || []
  const availableToys = allToys?.filter((toy) => toy.childId === null) || []

  if (isLoading) return <div className="text-center p-4">Betöltés...</div>
  if (!child) return <div className="alert alert-danger">Gyerek nem található</div>

  return (
    <div className="container mt-4">
      <Link to="/" className="btn btn-secondary mb-3">← Vissza a gyerekekhez</Link>
      <h1 className="mb-4">{child.name}</h1>
      
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Gyerek adatai</h5>
          <p><strong>Cím:</strong> {child.address}</p>
          <p><strong>Jó:</strong> {child.good ? 'Igen' : 'Nem'}</p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <h3>Mikulástól kért játékok</h3>
          {linkedToys.length === 0 ? (
            <p className="text-muted">Nincs kért játék</p>
          ) : (
            <div className="list-group">
              {linkedToys.map((toy) => (
                <div key={toy.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{toy.name}</strong>
                    <br />
                    <small className="text-muted">
                      Anyag: {toy.material} | Súly: {toy.weight}kg
                    </small>
                  </div>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => unlinkToyMutation.mutate(toy.id)}
                    disabled={unlinkToyMutation.isPending}
                  >
                    {unlinkToyMutation.isPending ? 'Törlés...' : 'Nem kéri'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="col-md-6">
          <h3>Elérhető játékok</h3>
          {availableToys.length === 0 ? (
            <p className="text-muted">Nincs elérhető játék</p>
          ) : (
            <div className="list-group">
              {availableToys.map((toy) => (
                  <div key={toy.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{toy.name}</strong>
                      <br />
                      <small className="text-muted">
                        Anyag: {toy.material} | Súly: {toy.weight}kg
                      </small>
                    </div>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => linkToyMutation.mutate(toy.id)}
                      disabled={linkToyMutation.isPending}
                    >
                      {linkToyMutation.isPending ? 'Kérés...' : 'Kér'}
                    </button>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChildDetail

