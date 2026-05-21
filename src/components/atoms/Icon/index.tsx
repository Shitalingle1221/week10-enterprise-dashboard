export const Icon = ({ name, size = 24 }: { name: string; size?: number }) => {
  return (
    <svg
      aria-label={name}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      role="img"
    >
      <title>{name}</title>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
};
