import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './Layout'
import Landing from './pages/Home/Landing'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [{ index: true, element: <Landing /> }],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
