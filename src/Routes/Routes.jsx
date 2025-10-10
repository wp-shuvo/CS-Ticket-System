import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home';
import MainLayouts from '../Layouts/MainLayouts';
import Apps from '../Pages/Apps';
import AppDetails from '../Pages/AppDetails';
import ErrorPage from '../Pages/ErrorPage';
import Installation from '../Pages/Installation';
import ContactUs from '../Pages/ContactUs';
import AboutUs from '../Pages/AboutUs';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayouts />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: (
      <span className="loading loading-dots loading-xl text-center"></span>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/apps',
        element: <Apps />,
      },
      {
        path: '/appdetails',
        element: <AppDetails />,
      },
      {
        path: '/installation',
        element: <Installation />,
      },
      {
        path: '/contactus',
        element: <ContactUs />,
      },
      {
        path: '/aboutus',
        element: <AboutUs />,
      },
    ],
  },
]);
export default router;
