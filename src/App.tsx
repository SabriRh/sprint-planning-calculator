import { useTheme } from './theme/useTheme';
import './App.css';

function App() {
  const { mode, toggle } = useTheme();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sprint Capacity Planner</h1>
        <button onClick={toggle}>
          {mode === 'light' ? '🌙 Mode sombre' : '☀️ Mode clair'}
        </button>
      </header>
      <main className="app-main">
        <p>Comming soon...</p>
      </main>
    </div>
  );
}

export default App;