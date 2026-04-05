import './Header.css';

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-logo">
        <a href="/">NAVA</a>
      </div>
      <nav className="header-nav">
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#products">Products</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
