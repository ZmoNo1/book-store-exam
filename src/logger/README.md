# Logger 日志系统设计文档

## 功能说明
- 支持四级日志：verbose / info / warning / error
- 统一日志输出接口，当前输出到控制台
- 预留文件写入扩展能力，可直接开启文件日志

## 使用示例
```typescript
import { logger } from './logger/Logger';

logger.info('应用启动成功');
logger.warning('这是一条警告日志');
logger.error('加载数据失败');
logger.verbose('调试信息：当前用户为 xxx');