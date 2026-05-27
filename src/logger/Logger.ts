import { LogLevel } from './types';
import { NativeFileWriteSync } from './utils';

export class Logger {
  private level: LogLevel;

  constructor(level: LogLevel = 'info') {
    this.level = level;
  }

  verbose(message: string) {
    this.log('verbose', message);
  }

  info(message: string) {
    this.log('info', message);
  }

  warning(message: string) {
    this.log('warning', message);
  }

  error(message: string) {
    this.log('error', message);
  }

  private log(level: LogLevel, message: string) {
    const prefix = `[${new Date().toISOString()}] [${level.toUpperCase()}]`;
    const text = `${prefix} ${message}`;

    // 当前输出到控制台
    console.log(text);

    // 预留文件输出（未来可扩展）
    // NativeFileWriteSync('./app.log', text);
  }
}

// 导出单例
export const logger = new Logger();