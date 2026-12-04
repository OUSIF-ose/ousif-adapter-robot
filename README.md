# OUSIF Robot Adapter

> 智元 D1 Ultra 四足机器人与灵犀 X2 具身机器人的 OUSIF 接口示例。当前交付为可运行的模拟适配器、Schema、客户端和部署边界，不包含实机兼容声明。

## 当前交付

### D1 Ultra · HighLevel 远遥

- `src/agibot-d1-ultra.js`：HighLevel 语义、限速、状态解析和软件停止模拟。
- `profiles/d1-ultra.json`：SDK／版本候选、项目保守限速和本体行为边界。
- `interfaces/d1-ultra-teleop.schema.json`：20 Hz、250 ms TTL、无横移的运动指令 Schema。
- `bindings/d1-highlevel.binding.json`：OUSIF 语义与待审核 SDK 绑定；所有厂商函数名为 `null`。
- `examples/d1-edge-agent.example.yaml`：边缘代理、网络隔离、看门狗与恢复配置示例。
- `examples/d1-teleop-client.mjs`：建会话、站立、40 次心跳、停止和释放的完整示例。

D1 路线不声明官方 ROS、建图、导航、航点或自动回充；不启用 LowLevel、跳跃、后空翻或无人值守。SDK 运行控制权、3 秒无数据阻尼趴下和 SDK 无电池保护必须在实机门禁中验证。

### 灵犀 X2 · 远程导览

- `src/agibot-aimrt.js`：低频 RPC 导览、讲解调度、状态解析与运动字段拒绝。
- `profiles/agibot-x2-boundary.json`：官方导览包／AimDK 接续边界和实机门禁。
- `interfaces/x2-remote-guide.schema.json`：状态、导览开始／暂停／继续／停止和讲解请求 Schema。
- `bindings/x2-remote-guide.binding.json`：候选语义绑定；实际 RPC 路径和方法均为 `null`。
- `examples/x2-edge-agent.example.yaml`：Ubuntu 22.04、ROS 2 Humble、候选网络与接管配置。
- `examples/x2-remote-guide-client.mjs`：状态、导览、讲解、暂停、继续和停止示例。

X2 的 HTTP JSON RPC 仅用于低频业务控制，ROS 2 Topic 仅按需用于状态和事件；不生成 `/cmd_vel`、关节或力矩指令。软件停止不等于硬件急停。真实急停 `L1+R1+创建键` 会导致全身卸力瘫倒，必须由受训现场人员按官方流程和保护架要求演练。

## 运行示例

```bash
npm test

# 在相邻核心仓库启动完整适配器后，分别运行：
node examples/d1-teleop-client.mjs
node examples/x2-remote-guide-client.mjs
```

默认 API 为 `http://127.0.0.1:8080/connector/v1/demo`，可通过 `OUSIF_API_ROOT` 修改。两个客户端只访问模拟设备 `sim-agibot-d1-ultra-01` 和 `sim-agibot-x2-01`。

当前 16 项适配器测试通过；核心仓库另有 35 项测试，其中包含两个示例客户端的真实 HTTP 端到端验证。`vendor_path=null`、`vendor_method=null`、`vendor_topic=null` 表示不会猜测私有 RPC、Topic 或 SDK 方法。

## 实机接入前置条件

1. 取得厂商交付的精确型号、固件、SDK／AimDK 版本和接口文档，并审核函数签名、坐标系、单位、超时和错误码。
2. 完成现场安全评审、操作授权、清场、低电策略、本地看门狗、人工接管和真实急停演练。
3. 将 SDK／RPC 绑定放在机器人所在边缘代理，不把设备 SDK 或 RPC 直接暴露到公网。
4. 先模拟，再 Shadow／只读，再在空旷受控场地进行短时有人旁站测试；每阶段独立留证并可回滚。
5. 按 `ousif-docs/D1_ULTRA_TELEOP_DEPLOYMENT.md` 和 `ousif-docs/X2_REMOTE_GUIDE_DEPLOYMENT.md` 完成部署与验收。

## 公开资料

- [智元 D1 Edu Ultra SDK](https://github.com/AgibotTech/agibot_D1_Edu-Ultra)
- [智元 AimDK X2 0.8.2 文档](https://x2-aimdk.agibot.com/zh-cn/v0.8.2/index.html)
- [AimRT 开源运行时](https://github.com/AimRT/AimRT)

许可：Apache-2.0。GitHub：[OUSIF-ose](https://github.com/OUSIF-ose)；Gitee：[ousif](https://gitee.com/ousif)。
