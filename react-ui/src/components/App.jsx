import { useState } from 'react';
import MigrationPanel from './MigrationPanel';
import LogsViewer from './LogsViewer';

export default function App() {
  const [tab, setTab] = useState('migrate');
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">VM Migrator</h1>
      <div className="mb-4">
        <button className={"mr-2 p-2 " + (tab === 'migrate' ? 'bg-blue-500 text-white' : 'bg-gray-200')} onClick={() => setTab('migrate')}>Migrate</button>
        <button className={"p-2 " + (tab === 'logs' ? 'bg-blue-500 text-white' : 'bg-gray-200')} onClick={() => setTab('logs')}>Logs</button>
      </div>
      {tab === 'migrate' ? <MigrationPanel /> : <LogsViewer />}
    </div>
  );
}
