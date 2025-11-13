import { BrowserRouter, Link, Route, Routes } from 'react-router'
import { TasksPage } from './pages/tasks/tasks-page'
import { AuthPage } from './pages/auth/auth-page'

function App() {

  return (
      <BrowserRouter>
        <nav>
          <div className='nav-links'>
            <Link to="/tasks">Задачи</Link>
          </div>
          <div className='nav-buttons'>
            {!localStorage.getItem('token') && <Link to="/auth">
              <button>Вход</button>
            </Link>}
            {localStorage.getItem('token') && <button onClick={() => {
              localStorage.removeItem('token')
              location.reload()
            }}>Выход</button>}
          </div>
        </nav>

        <Routes>
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
