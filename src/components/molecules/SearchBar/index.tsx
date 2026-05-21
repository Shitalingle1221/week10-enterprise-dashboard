import { Input } from '../../atoms/Input';
import { Button } from '../../atoms/Button';

export const SearchBar = () => {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Input placeholder="Search..." />
      <Button>Search</Button>
    </div>
  );
};
