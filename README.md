# OUSIF Robot Adapter

> 服务机器人、四足机器人与具身机器人的接入边界。本版本提供智元 AimDK／ROS 2／AimRT 方向的任务级演示，不包含真实运动控制。

## 当前交付

- `src/agibot-aimrt.js`：OUSIF 高层任务、状态与能力声明边界。
- `profiles/agibot-x2-boundary.json`：X2 文档候选 Profile、未支持能力和实机接入条件。
- `fixtures/task-state.json`：高层任务状态样例。
- `test/agibot.test.js`：任务映射、未知字段拒绝和无低层控制指令检查。

```bash
npm test
```

当前 3 项测试通过。`vendor_topic=null`、`vendor_method=null` 表示不会猜测智元私有 Topic 或 SDK 方法；不会生成关节、速度或导航实机指令。

## 公开资料

- [智元 AimDK X2 0.8.2 文档](https://x2-aimdk.agibot.com/zh-cn/v0.8.2/index.html)
- [AimRT 开源运行时](https://github.com/AimRT/AimRT)
- [AgiBot World](https://github.com/OpenDriveLab/AgiBot-World)

真实适配需确认具体机型与硬件变体、官方 SDK、AimDK 版本、ROS 2 发行版、网络边界、本地急停、人工接管和实机测试。其他智元机型不因本 Profile 自动获得兼容声明。

机器人本地急停、避障、联锁和最小风险策略必须独立于我方中台。文旅导览演示不开放载客、支付开舱或高风险自主控制。

许可：Apache-2.0。GitHub：[OUSIF-ose](https://github.com/OUSIF-ose)；Gitee：[ousif](https://gitee.com/ousif)。
