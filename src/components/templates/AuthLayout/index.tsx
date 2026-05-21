// src/components/templates/AuthLayout/index.tsx

export const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0789a3',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem',
      }}
    >
      {children}
    </div>
  );
};
