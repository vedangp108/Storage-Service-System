import { useAuth } from './context/AuthContext';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f1419] flex items-center justify-center">
        <div className="text-[#aab7c4]">Loading...</div>
      </div>
    );
  }

  return user ? <Dashboard /> : <Auth />;
}

export default App;
