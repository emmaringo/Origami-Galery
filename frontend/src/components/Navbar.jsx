function Navbar() {
    return (
        <header className="navbar">
            <a href="#inicio" className="logo">
                <span className="logo-icon">折</span>
                Origami Gallery
            </a>

            <nav className="nav-links">
                <a href="#inicio">Inicio</a>
                <a href="#galeria">Galería</a>
                <a href="#agregar">Agregar figura</a>
            </nav>
        </header>
    );
}

export default Navbar;
