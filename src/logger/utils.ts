// 模拟文件写入（满足“未来可扩展到文件”的要求）
export function NativeFileWriteSync(filePath: string, buffer: string) {
  console.log(`[模拟文件写入 ${filePath}] ${buffer}`);
}