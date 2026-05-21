import { NavLink } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/dashboard/analytics', label: 'Analytics' },
  { to: '/dashboard/reports', label: 'Reports' },
  { to: '/settings', label: 'Settings' },
];

export const Sidebar = () => {
  const userRole = useAppSelector((state) => state.auth.user?.role);

  return (
    <aside style={{ width: '250px', padding: '1rem', borderRight: '1px solid #e5e7eb' }}>
      <nav>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {navItems.map((item) => (
            <li key={item.to} style={{ marginBottom: '0.5rem' }}>
              <NavLink
                to={item.to}
                end={item.end}
                style={({ isActive }) => ({
                  display: 'block',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  color: isActive ? '#1d4ed8' : '#374151',
                  background: isActive ? '#dbeafe' : 'transparent',
                  fontWeight: isActive ? 600 : 400,
                  textDecoration: 'none',
                })}
              >
                {item.label}
              </NavLink>
            </li>
          ))}

          {userRole === 'admin' && (
            <li style={{ marginBottom: '0.5rem' }}>
              <NavLink
                to="/users"
                style={({ isActive }) => ({
                  display: 'block',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  color: isActive ? '#1d4ed8' : '#374151',
                  background: isActive ? '#dbeafe' : 'transparent',
                  fontWeight: isActive ? 600 : 400,
                  textDecoration: 'none',
                })}
              >
                Users
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
};
