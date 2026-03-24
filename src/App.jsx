import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar.jsx';
import Home from "./components/Home.jsx";
import Paste from './components/Paste.jsx';

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:<div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:"/pages",
      element:<div>
        <Navbar/>
        <Paste/>
      </div>
    },
    {
      path:"/pages/:id",
      element:<div>
        <Navbar/>
        <Paste/>
      </div>
    }
  ]
)

function App() {
  return (
    <div>
      <RouterProvider router={router}/>

    </div>
  )
}

export default App