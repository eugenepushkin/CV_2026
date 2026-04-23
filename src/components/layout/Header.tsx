import { NAV_ITEMS } from '../../constants/navigation';

type HeaderProps = {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

function Header({ isMenuOpen, onToggleMenu, onCloseMenu }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="logo" href="#hero" onClick={onCloseMenu}>
          YP
        </a>
        <button
          className={`burger ${isMenuOpen ? 'is-open' : ''}`}
          type="button"
          aria-expanded={isMenuOpen}
          aria-label="Toggle menu"
          onClick={onToggleMenu}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={onCloseMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <button
        className={`menu-backdrop ${isMenuOpen ? 'is-visible' : ''}`}
        onClick={onCloseMenu}
        aria-label="Close menu overlay"
        type="button"
      />
    </header>
  );
}

export default Header;
