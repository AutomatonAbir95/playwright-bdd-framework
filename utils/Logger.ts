import { createLogger, transports, format } from 'winston';

const { combine, timestamp, printf, colorize } = format;
// Define a custom plain-text log format
const logFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level.toUpperCase()}]: ${message}`;
});

export default createLogger({
  level: 'info', // Minimum level to log (error, warn, info, http, verbose, debug, silly)
  format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), logFormat),
  transports: [
    // 1. Output to the console (with colors)
    new transports.Console({
      format: combine(colorize({ all: true }), logFormat),
    }),
    // 2. Output to a text/log file (plain text, no ANSI color codes)
    new transports.File({
      filename: './Logs/log.txt',
    }),
  ],
});
