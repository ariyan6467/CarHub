import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Root.jsx';
import Home from './Layout/Home/Home.jsx';
import Register from './Authantication/BuyerRegister.jsx';
import Login from './Authantication/Login.jsx';
import BuyerRegister from './Authantication/BuyerRegister.jsx';
import SellerRegister from './Authantication/SellerRegister.jsx';
import AdminRegister from './Authantication/AdminRegister.jsx';
import AuthProvider from './Auth/AuthProvider.jsx';
import MainDashboard from './Layout/Dashboard/MainDashboard.jsx';


const router = createBrowserRouter([
  {
    path: "/",
   Component:Root,
   children:[
    {
      index:true,
      Component:Home
    },
    {
      path:"/buyer-register",
      Component:BuyerRegister
    },
    {
      path:"/seller-register",
      Component:SellerRegister
    },
    {
      path:"/admin-register",
      Component:AdminRegister
    },
    {
      path:"/login",
      Component:Login
    }
   ]
  },
  {
    path:"/dashboard",
    Component:MainDashboard,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
    <RouterProvider router={router} />,
   </AuthProvider>
  </StrictMode>,
)
