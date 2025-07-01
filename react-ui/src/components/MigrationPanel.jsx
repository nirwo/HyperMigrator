import { useState } from 'react';

export default function MigrationPanel() {
  const [vmName, setVmName] = useState('');
  const [exportPath, setExportPath] = useState('');
  const [outputPath, setOutputPath] = useState('');
  const [vhdxPath, setVhdxPath] = useState('');
  const [output, setOutput] = useState('');

  const runMigration = async () => {
    const { ipcRenderer } = window.require('electron');
    const result = await ipcRenderer.invoke('run-migration', { vmName, exportPath, outputPath, vhdxPath });
    setOutput(result.map(r => `[${r.step}]
${r.stdout || r.stderr}`).join('\n\n'));
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Migrate a VM</h2>
      <input type="text" placeholder="VM Name" value={vmName} onChange={(e) => setVmName(e.target.value)} className="border p-2 w-full mb-2" />
      <input type="text" placeholder="Export Path" value={exportPath} onChange={(e) => setExportPath(e.target.value)} className="border p-2 w-full mb-2" />
      <input type="text" placeholder="Output VMDK Path" value={outputPath} onChange={(e) => setOutputPath(e.target.value)} className="border p-2 w-full mb-2" />
      <input type="text" placeholder="VHDX Path" value={vhdxPath} onChange={(e) => setVhdxPath(e.target.value)} className="border p-2 w-full mb-2" />
      <button onClick={runMigration} className="bg-blue-500 text-white p-2 rounded">Start Migration</button>
      <pre className="mt-4 bg-gray-100 p-2 overflow-x-auto">{output}</pre>
    </div>
  );
}
