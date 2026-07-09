import { DarkModeToggle } from "./DarkModeToggle";
import "./Header.css";

export function Header() {
  return (
    <header className="app-header">
      <h1 className="app-title">My App</h1>
      <div className="header-actions">
        <DarkModeToggle />
      </div>
    </header>
  );
}
