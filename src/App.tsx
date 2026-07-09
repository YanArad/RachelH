import { ThemeProvider } from "./context/ThemeContext";
import { Header } from "./components/Header";

export function App() {
  return (
    <ThemeProvider>
      <Header />
      <main style={{ padding: "24px" }}>
        <p>Toggle the dark mode switch in the header to change themes.</p>
      </main>
    </ThemeProvider>
  );
}
