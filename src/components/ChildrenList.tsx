import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { childrenApi, type Child } from '../services/api'

function ChildrenList() {
  const { data: children, isLoading, error } = useQuery<Child[]>({
    queryKey: ['children'],
    queryFn: childrenApi.getAll,
  })

  if (isLoading) return <div className="text-center p-4">Betöltés...</div>
  if (error) return <div className="alert alert-danger">Hiba a gyerekek betöltése során</div>

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Gyerekek</h1>
      <div className="row">
        {children?.map((child) => (
          <div key={child.id} className="col-md-6 col-lg-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{child.name}</h5>
                <p className="card-text">
                  <strong>Cím:</strong> {child.address}<br />
                  <strong>Jó:</strong> {child.good ? 'Igen' : 'Nem'}<br />
                  <strong>Kért játékok:</strong> {child.toys?.length ?? 0}
                </p>
                <Link to={`/children/${child.id}`} className="btn btn-primary">
                  Részletek megtekintése
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ChildrenList

