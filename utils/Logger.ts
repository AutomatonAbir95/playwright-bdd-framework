import { createLogger, transports, format } from 'winston';

const { combine, timestamp, printf } = format;
const logFormat = printf(({ message, timestamp }) => {
  return `${timestamp}: ${message}`;
});
const consoleFormat = printf(({ message, timestamp }) => {
  return `${timestamp}: \u001b[32m${message}\u001b[39m`;
});

export default createLogger({
  level: 'info', // Minimum level to log (error, warn, info, http, verbose, debug, silly)
  format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), logFormat),
  transports: [
    new transports.Console({
      format: consoleFormat,
    }),
    new transports.File({
      filename: './Logs/log.txt',
      maxsize: 2 * 1024 * 1024,
      maxFiles: 1,
      tailable: true,
    }),
  ],
});
