// src/components/templates/DashboardLayout/index.tsx

import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../organisms/Sidebar';
import { Header } from '../../organisms/Header';

export const DashboardLayout = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <Header />

      <div
        style={{
          display: 'flex',
          flex: 1,
        }}
      >
        <Sidebar />

        <main
          style={{
            flex: 1,
            padding: '1rem',
            background: '#f8fafc',
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};