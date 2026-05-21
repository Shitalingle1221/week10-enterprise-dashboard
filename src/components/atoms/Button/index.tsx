export const Button = ({ children, variant = 'primary', ...props }: any) => {
  return (
    <button
      style={{
        padding: '0.5rem 1rem',
        borderRadius: '0.5rem',
        border: 'none',
        cursor: 'pointer',
        backgroundColor: variant === 'primary' ? '#3b82f6' : '#6b7280',
        color: 'white',
      }}
      {...props}
    >
      {children}
    </button>
  );
};
