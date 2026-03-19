import React from 'react';
import { Outlet } from 'react-router-dom';
import { AdminLanguageProvider } from './context/AdminLanguageContext';

const AdminWrapper = () => {
  return (
    <AdminLanguageProvider>
      <Outlet />
    </AdminLanguageProvider>
  );
};

export default AdminWrapper;
