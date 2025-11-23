import { useState } from 'react';
import { LogOut, Plus, MoreVertical } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { FileUpload } from './FileUpload';
import { FileList } from './FileList';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleUploadComplete = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-500/20 rounded-lg">
                <div className="text-lg font-bold text-blue-400">V</div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Vault</h1>
                <p className="text-xs text-slate-400">Workspace</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-slate-700/50">
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                <span className="text-sm text-slate-300">{user?.email}</span>
              </div>
              <button
                onClick={signOut}
                className="flex items-center space-x-2 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Library</h2>
            <p className="text-slate-400">Organize and manage your resources</p>
          </div>
          <div className="flex items-center space-x-2 text-slate-400 text-sm">
            <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Plus className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Add New Item</h3>
            </div>
            <FileUpload onUploadComplete={handleUploadComplete} />
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white">Resources</h3>
              <p className="text-slate-400 text-sm mt-1">Your uploaded items</p>
            </div>
            <FileList refreshTrigger={refreshTrigger} />
          </div>
        </div>
      </main>
    </div>
  );
}
