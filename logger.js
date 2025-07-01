const { createLogger, format, transports } = require('winston');
require('winston-daily-rotate-file');
const path = require('path');

const logDir = path.join(__dirname, 'logs');

const logger = createLogger({
  format: format.combine(
    format.timestamp(),
    format.printf(info => `[${info.timestamp}] [${info.level.toUpperCase()}] ${info.message}`)
  ),
  transports: [
    new transports.DailyRotateFile({
      filename: path.join(logDir, 'migration-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '5m',
      maxFiles: '14d',
      zippedArchive: true,
    }),
    new transports.Console()
  ]
});

module.exports = logger;
