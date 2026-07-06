import { useState } from "react";
import { useUser } from "../hooks/useUser";

export const Dashboard = () => {
  const { user, theme, toggleTheme, updateUserProfile } = useUser();
  const [displayName, setDisplayName] = useState(user.name);
  const [emailAddress, setEmailAddress] = useState(user.email);
    
  useEffect(() => {
    setDisplayName(user.name);
    setEmailAddress(user.email);
  }, [user]);

  const handleSaveChanges = (e) => {
    e.preventDefault();
    updateUserProfile({ name: displayName, email: emailAddress });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Encabezado Principal */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Hola de nuevo, {user.name}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Here's what's happening with your workspace today.
        </p>
      </div>

      {/* Grid de Paneles Superiores */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel 1: Profile Settings */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-start gap-3 mb-6">
              <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  Profile Settings
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Manage your public identity
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveChanges} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-700 rounded-md bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-700 rounded-md bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </form>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <span className="text-xs italic text-gray-400">
              Last updated: 2 days ago
            </span>
            <button
              onClick={handleSaveChanges}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold py-2 px-4 rounded-md shadow-sm transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>

        {/* Panel 2: App Preferences */}
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-start gap-3 mb-6">
              <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  App Preferences
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Customize your workspace experience
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Selector de Tema */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Theme Mode
                  </h4>
                  <p className="text-xs text-gray-400">
                    Switch between light and dark visual styles
                  </p>
                </div>
                <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg border border-gray-200/50 dark:border-gray-700">
                  <button
                    onClick={() => theme === "dark" && toggleTheme()}
                    className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-all ${theme === "light" ? "bg-white text-gray-900 shadow-sm" : "text-gray-400 hover:text-gray-200"}`}
                  >
                    ☀️ Light
                  </button>
                  <button
                    onClick={() => theme === "light" && toggleTheme()}
                    className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-all ${theme === "dark" ? "bg-gray-900 text-white shadow-sm" : "text-gray-500 hover:text-gray-400"}`}
                  >
                    🌙 Dark
                  </button>
                </div>
              </div>

              {/* Idioma de la interfaz */}
              <div className="flex items-center justify-between border-t border-gray-50 dark:border-gray-800/60 pt-3">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18"
                    />
                  </svg>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Interface Language
                  </span>
                </div>
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 cursor-pointer">
                  English (US) ▾
                </span>
              </div>

              {/* Switch de Notificaciones */}
              <div className="flex items-center justify-between border-t border-gray-50 dark:border-gray-800/60 pt-3">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />
                  </svg>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email Notifications
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </div>

          <button className="mt-6 w-full py-2 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700/80 border border-gray-200/60 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-md transition-colors">
            Reset to Default
          </button>
        </div>
      </div>

      {/* Grid de Métricas Inferiores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
            💵
          </div>
          <div>
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
              Current Plan
            </p>
            <p className="text-base font-bold text-gray-900 dark:text-white">
              Pro Monthly
            </p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl">
            📊
          </div>
          <div>
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
              Storage Used
            </p>
            <p className="text-base font-bold text-gray-900 dark:text-white">
              8.4 GB / 20 GB
            </p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 rounded-xl">
            🛡️
          </div>
          <div>
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
              Security Level
            </p>
            <p className="text-base font-bold text-gray-900 dark:text-white">
              Excellent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
