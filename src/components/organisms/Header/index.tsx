import { SearchBar } from '../../molecules/SearchBar';
import { UserMenu } from '../../molecules/UserMenu';

export const Header = () => {
  return (
    <header style={{ padding: '1rem', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1>Enterprise Dashboard</h1>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <SearchBar />
        <UserMenu />
      </div>
    </header>
  );
};
