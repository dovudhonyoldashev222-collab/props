import "./header.css";

const Header = ({ users, onSearch }) => {
  return (
    <header>
      <a href="/" className="logo">
        Logo
      </a>

      <input
        type="search"
        onChange={(e) => onSearch(e.target.value)}
        placeholder="search by name"
      />

      <p>Users: {users.length}</p>
    </header>
  );
};

export default Header;