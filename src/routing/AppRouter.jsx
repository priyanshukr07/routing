import React, { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomepageLayout from './layouts/HomepageLayout'
import Men from './pages/Men'
import Women from './pages/Women'
import Kids from './pages/Kids'
import Sale from './pages/Sale'
import Landing from './pages/Landing'
import Menslayout from './layouts/MensLayout'
import ViewMore from './components/ViewMore'
import Login from './pages/Login'
import Signup from './pages/Signup'
// import Notification from './pages/Notification'
const Notification =lazy(()=> import('./pages/Notification'))
// import Profile from './pages/Profile'
const Profile =lazy(()=> import('./pages/Profile'))


const AppRouter = () => {
    const router = createBrowserRouter([
        {
            path:"/",
            element:<HomepageLayout/>,
            children:[
                {
                    path:'men',
                    element:<Menslayout/>,
                    children:[
                        {
                            index:true,
                            element:<Men/>
                        },
                        {
                            path:':id',
                            element:<ViewMore/>
                        }
                    ]
                },
                {
                    path:'women',
                    element:<Women/>
                },
                {
                    path:'kids',
                    element:<Kids/>
                },
                {
                    path:'sale',
                    element:<Sale/>
                },
                {
                    index:true,
                    element:<Landing/>
                },
                {
                    path:'login',
                    element:<Login/>
                },
                {
                    path:'register',
                    element:<Signup/>
                },
                {
                    path:'notification',
                    element:<Notification/>
                },
                {
                    path:"profile",
                    element:<Profile/>
                }
            ]
        }
    ])
  return (
    <RouterProvider router={router} />
  )
}

export default AppRouter