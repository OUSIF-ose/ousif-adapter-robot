# OUSIF Robot Adapter

> 智元 D1 Ultra 四足机器人与灵犀 X2 具身机器人的 OUSIF 接口示例。当前交付为可运行的模拟适配器、Schema、客户端、S4 马戏表演编排和部署边界，不包含实机兼容声明。

## 当前交付

### D1 Ultra · HighLevel 远遥与模拟表演

- `src/agibot-d1-ultra.js`：HighLevel 语义、限速、状态解析、软件停止、作业围栏与五类模拟表演动作。
- `profiles/d1-ultra.json`：SDK／版本候选、项目保守限速、本体行为和模拟表演边界。
- `interfaces/d1-ultra-teleop.schema.json`：20 Hz、250 ms TTL、无横移的运动指令 Schema。
- `bindings/d1-highlevel.binding.json`：OUSIF 语义与待审核 SDK 绑定；所有厂商函数名为 `null`。
- `examples/d1-edge-agent.example.yaml`：边缘代理、网络隔离、看门狗与恢复配置示例。
- `examples/d1-teleop-client.mjs`：建会话、站立、40 次心跳、停止和释放的完整示例。

D1 路线不声明官方 ROS、建图、导航、航点或自动回充；不启用 LowLevel 或无人值守。跳跃、后空翻、向前、向后和转圈仅在 S4 中作为模拟表演语义，不构成官方 SDK 或实机能力声明。SDK 运行控制权、3 秒无数据阻尼趴下和 SDK 无电池保护必须在实机门禁中验证。

### 灵犀 X2 · 远程导览与模拟指挥

- `src/agibot-aimrt.js`：低频 RPC 导览、讲解调度、状态解析、模拟场地探查、语音与预设姿势联动。
- `profiles/agibot-x2-boundary.json`：官方导览包／AimDK 接续边界和实机门禁。
- `interfaces/x2-remote-guide.schema.json`：状态、导览、场地探查、讲解与预设姿势请求 Schema。
- `bindings/x2-remote-guide.binding.json`：候选语义绑定；实际 RPC 路径和方法均为 `null`。
- `examples/x2-edge-agent.example.yaml`：Ubuntu 22.04、ROS 2 Humble、候选网络与接管配置。
- `examples/x2-remote-guide-client.mjs`：状态、导览、讲解、暂停、继续和停止示例。

X2 的 HTTP JSON RPC 仅用于低频业务控制，ROS 2 Topic 仅按需用于状态和事件；不生成 `/cmd_vel`、关节或力矩指令。软件停止不等于硬件急停。真实急停 `L1+R1+创建键` 会导致全身卸力瘫倒，必须由受训现场人员按官方流程和保护架要求演练。

### S4 · 马戏表演

- X2 为指挥者，D1 为表演者；执行时分别建立模拟适配器连接并写审计。
- X2 模拟探查场地并生成 `SIMULATION_LOCAL` 圆形作业围栏，D1 必须先接收围栏才能执行表演。
- 五组动作依次为跳跃、后空翻、向前、向后、绕着转圈；每组包含相同 cue ID 的 X2 语音、X2 预设姿势和 D1 模拟动作。
- 每次执行生成 18 项事务，最后生成 D1 零速度停止；所有结果标记为模拟证据。
- 控制台总览和“远遥示范”均可一键执行，详细页面展示设备图片、连接、围栏、节目单和联动清单。

## 运行示例

```bash
npm test

# 在相邻核心仓库启动完整适配器后，分别运行：
node examples/d1-teleop-client.mjs
node examples/x2-remote-guide-client.mjs
```

S4 可通过 `POST /connector/v1/demo/scenarios/S4/run` 或控制台按钮运行。

默认 API 为 `http://127.0.0.1:8080/connector/v1/demo`，可通过 `OUSIF_API_ROOT` 修改。两个客户端只访问模拟设备 `sim-agibot-d1-ultra-01` 和 `sim-agibot-x2-01`。

当前 20 项适配器测试通过；核心仓库另有 37 项测试，其中包含 S4 双机协同和两个示例客户端的真实 HTTP 端到端验证。`vendor_path=null`、`vendor_method=null`、`vendor_topic=null` 表示不会猜测私有 RPC、Topic 或 SDK 方法。

## 实机接入前置条件

1. 取得厂商交付的精确型号、固件、SDK／AimDK 版本和接口文档，并审核函数签名、坐标系、单位、超时和错误码。
2. 完成现场安全评审、操作授权、清场、低电策略、本地看门狗、人工接管和真实急停演练。
3. 将 SDK／RPC 绑定放在机器人所在边缘代理，不把设备 SDK 或 RPC 直接暴露到公网。
4. 先模拟，再 Shadow／只读，再在空旷受控场地进行短时有人旁站测试；每阶段独立留证并可回滚。
5. S4 实机化还需审核实际建图／探查、围栏坐标、动作可用性、预设姿势 ID、语音内容、cue 时序和异常停止；未完成前只能运行模拟。
6. 按 `ousif-docs/D1_ULTRA_TELEOP_DEPLOYMENT.md` 和 `ousif-docs/X2_REMOTE_GUIDE_DEPLOYMENT.md` 完成部署与验收。

## 公开资料

- [智元 D1 Edu Ultra SDK](https://github.com/AgibotTech/agibot_D1_Edu-Ultra)
- [智元 AimDK X2 0.8.2 文档](https://x2-aimdk.agibot.com/zh-cn/v0.8.2/index.html)
- [AimRT 开源运行时](https://github.com/AimRT/AimRT)
- [灵犀 X2 官方产品页](https://www.agibot.com.cn/products/X2)

许可：Apache-2.0。GitHub：[OUSIF-ose](https://github.com/OUSIF-ose)；Gitee：[ousif](https://gitee.com/ousif)。

<!-- OUSIF-ENGLISH-SECTION -->
## English

> English companion for international contributors. The Chinese text above is the working source of truth; this section is maintained in sync with it.

**Scope:** OUSIF interface examples for AgiBot D1 Ultra quadruped and Lingxi X2 embodied robot: runnable simulation adapters, schemas, clients, S4 dual-robot choreography and deployment boundaries; no live-device compatibility claim.

**D1 Ultra:** `src/agibot-d1-ultra.js` implements HighLevel semantics, speed limits, state parsing, software stop, work zones and five simulated performance actions. `profiles/d1-ultra.json`, `interfaces/d1-ultra-teleop.schema.json` (20 Hz, 250 ms TTL), `bindings/d1-highlevel.binding.json` (vendor functions are `null`) and example teleop client/edge-agent config are included.
**X2:** `src/agibot-aimrt.js` implements low-frequency RPC remote guidance, narration scheduling, state parsing and simulated venue exploration. `bindings/x2-remote-guide.binding.json` keeps actual RPC paths and methods `null`; software stop is not a hardware emergency stop.
**S4:** X2 acts as conductor, D1 as performer; 18 transactions with five cue groups (jump, backflip, forward, backward, circle) and a simulated circular fence, all marked as simulation evidence.
**Quick start:** `npm test` (20 adapter tests); run `examples/d1-teleop-client.mjs` and `examples/x2-remote-guide-client.mjs` against a local core, or trigger `POST /connector/v1/demo/scenarios/S4/run`.
**Live-device gates:** verified model/firmware/SDK versions, site safety review, local watchdog, human takeover and staged simulation → shadow → supervised controlled trials. See the two device deployment guides in `ousif-docs`.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**License:** Apache-2.0.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
