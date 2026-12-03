import logo from "../../../assets/logo.svg";
import "./header.css";

export function Header() {
  return (
    <header className="app-header">
      <img className="app-header__logo" src={logo} alt="Rumo" />
    </header>
  );
}
