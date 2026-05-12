export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-white/10 p-6 flex flex-col justify-between">
      
      <div>
        <h1 className="text-3xl font-bold mb-12">
          Decode
        </h1>

        <nav className="space-y-4 text-white/60">

          <p className="hover:text-white cursor-pointer transition">
            Dashboard
          </p>

          <p className="hover:text-white cursor-pointer transition">
            Tasks
          </p>

          <p className="hover:text-white cursor-pointer transition">
            Team
          </p>

          <p className="hover:text-white cursor-pointer transition">
            Reports
          </p>

          <p className="hover:text-white cursor-pointer transition">
            Clock-In
          </p>

          <p className="hover:text-white cursor-pointer transition">
            Settings
          </p>

        </nav>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
        
        <p className="text-sm text-white/50">
          Active Workspace
        </p>

        <h2 className="text-lg font-semibold mt-1">
          Decode Studio
        </h2>

      </div>

    </aside>
  );
}