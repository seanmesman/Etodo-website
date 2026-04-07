import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Todo from './App.tsx'
import Register from './register.tsx';
import Login from './login.tsx';
import { createBrowserRouter,Navigate,RouterProvider  } from 'react-router-dom';
import User from './user.tsx';


const router = createBrowserRouter([{
  path: '/',
  element: <Navigate to="/login" replace />,
  errorElement: <div>404 Not Found</div>
},
{
  path: '/register',
  element: <Register/>
},
{
  path: '/login',
  element: <Login/>
},
{
  path: '/user',
  element: <User name={''} firstName={''} email={''} password={''}/>
},
{
  path: '/todo',
  element: <Todo/>
}

]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
