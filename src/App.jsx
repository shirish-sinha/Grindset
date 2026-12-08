import { useState } from 'react'

const TABS = ['Home', 'Tasks', 'Projects', 'Focus', 'Fitness']

function App() {
  const [activeTab, setActiveTab] = useState('Home')

  return (
    <div className="min-h-screen bg-background text-text flex flex-col md:flex-row">
      {/* Desktop sidebar */}
      <aside
        aria-label="Primary navigation"
        className="hidden md:flex md:flex-col md:w-56 md:shrink-0 bg-surface border-r border-border p-4"
      >
        <div className="px-3 py-2 mb-6">
          <span className="text-xl font-bold tracking-tight text-text">
            Grindset
          </span>
        </div>

        <nav className="flex flex-col gap-2">
          {TABS.map((tab) => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 active:scale-[0.99] cursor-pointer ${
                  isActive
                    ? 'bg-accent text-text'
                    : 'text-muted hover:bg-background hover:text-text'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden bg-surface border-b border-border px-4 py-3">
        <span className="text-lg font-bold tracking-tight text-text">
          Grindset
        </span>
      </header>

      {/* Main content area */}
      <main className="flex-1 p-6 pb-24 md:p-10 md:pb-10">
        <div className="max-w-3xl mx-auto bg-surface border border-border rounded-xl p-6">
          <h1 className="text-2xl font-bold text-text">{activeTab}</h1>
        </div>
      </main>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Primary navigation"
        className="md:hidden fixed bottom-0 inset-x-0 bg-surface border-t border-border flex justify-around items-center px-1 py-2"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors duration-150 active:scale-[0.98] cursor-pointer ${
                isActive
                  ? 'bg-accent text-text'
                  : 'text-muted hover:bg-background hover:text-text'
              }`}
            >
              {tab}
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default App
