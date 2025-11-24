// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import App from './App';
import Layout from './layouts/DashboardLayout';
import RegisterPlatePage from './page/RegisterPlatePage';
import LoginPage from './page/SignInPage';
import SignUpPage from './page/SignUpPage';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { HistoryPage } from './page/HistoryPage';
import { HomePage } from './page/HomePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <ProtectedRoute><Layout/></ProtectedRoute>,
        children: [
          { path: '/', element: <Navigate to="/home" replace /> },
          { path: '/home', element: <HomePage /> },
          { path: '/register_plate', element: <RegisterPlatePage /> },
          { path: '/history', element: <HistoryPage /> },
        ],
      },
      {
        path: 'signin',
        element: <LoginPage/>,
      },
      {
        path: 'signup',
        element: <SignUpPage/>,
      }
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
