import { useEffect, useState } from 'react';

export default function LogsViewer() {
  const [logs, setLogs] = useState('');

  useEffect(() => {
    const fetchLogs = async () => {
      const res = await window.electron.ipcRenderer.invoke('get-logs');
      setLogs(res);
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Migration Logs</h2>
      <pre className="bg-gray-100 p-2 h-96 overflow-y-auto whitespace-pre-wrap">{logs}</pre>
    </div>
  );
}
