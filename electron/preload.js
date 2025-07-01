const { contextBridge, ipcRenderer } = require('electron');
const fs = require('fs');
const path = require('path');
const orchestrator = require('../orchestrator');

contextBridge.exposeInMainWorld('electron', {
  ipcRenderer: {
    invoke: async (channel, args) => {
      if (channel === 'run-migration') {
        return await orchestrator.migrateVM(args.vmName, args.exportPath, args.outputPath, args.vhdxPath);
      } else if (channel === 'get-logs') {
        try {
          const logDir = path.join(__dirname, '../logs');
          const files = fs.readdirSync(logDir).filter(f => f.endsWith('.log')).sort().reverse();
          const content = fs.readFileSync(path.join(logDir, files[0]), 'utf8');
          return content;
        } catch (e) {
          return 'No logs found';
        }
      }
    }
  }
});
