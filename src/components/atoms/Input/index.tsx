export const Input = ({ ...props }: any) => {
  return (
    <input
      style={{
        padding: '0.5rem',
        borderRadius: '0.5rem',
        border: '1px solid #e5e7eb',
        fontSize: '1rem',
      }}
      {...props}
    />
  );
};
