import { useUser } from './hooks/useUser';
import { Header } from './components/Header';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';

function App() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200 flex flex-col justify-between">
      <div>
        {user && <Header />}
        <main>
          {user ? <Dashboard /> : <Login />}
        </main>
      </div>

      {/* Footer corporativo de referencia */}
      <footer className="py-6 border-t border-gray-100 dark:border-gray-900 text-center text-xs text-gray-400 dark:text-gray-500">
        © 2026 SaaS Dash Inc. All rights reserved. • <span className="hover:underline cursor-pointer">Privacy Policy</span> • <span className="hover:underline cursor-pointer">Terms of Service</span>
      </footer>
    </div>
  );
}

export default App;