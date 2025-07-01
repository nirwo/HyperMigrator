const path = require('path');
const { exec } = require('child_process');
const logger = require('./logger');

function runScript(scriptPath, args = [], step) {
  return new Promise((resolve) => {
    const cmd = `powershell -ExecutionPolicy Bypass -File "${scriptPath}" ${args.join(' ')}`;
    exec(cmd, (error, stdout, stderr) => {
      if (error) {
        logger.error(`[${step}] ${stderr}`);
        resolve({ step, error, stdout, stderr });
      } else {
        logger.info(`[${step}] ${stdout}`);
        resolve({ step, stdout });
      }
    });
  });
}

module.exports = {
  async migrateVM(vmName, exportPath, outputPath, vhdxPath) {
    const results = [];
    results.push(await runScript(path.join(__dirname, 'scripts/export-vm.ps1'), [vmName, exportPath], 'Export VM'));
    results.push(await runScript(path.join(__dirname, 'scripts/convert-vmdk.ps1'), [outputPath, vhdxPath], 'Convert Disk'));
    results.push(await runScript(path.join(__dirname, 'scripts/create-hyperv.ps1'), [vmName, vhdxPath], 'Create VM'));
    return results;
  }
};
