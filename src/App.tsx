import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import ChildrenList from './components/ChildrenList'
import ChildDetail from './components/ChildDetail'
import ToysList from './components/ToysList'
import AddChild from './components/AddChild'

function App() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<ChildrenList />} />

        {/* debug route */}
        <Route path="/children/new" element={<AddChild />} />
        
        <Route path="/children/:id" element={<ChildDetail />} />
        <Route path="/toys" element={<ToysList />} />
      </Routes>
    </>
  )
}

export default App
