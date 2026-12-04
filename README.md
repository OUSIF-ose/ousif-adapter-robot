# ousif-adapter-robot

> OUSIF 机器人适配器：服务机器人 / 四足机器人接入（待共建）。

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

## 关于 OUSIF

OUSIF 用适配器把厂商私有协议翻译为统一开放标准，让设备一次接入、全域互联，平台一次开发、多品牌即插即用。

- GitHub: https://github.com/OUSIF-ose ｜ Gitee: https://gitee.com/calvinusys
- 运行参考站点：https://152.136.39.242/ousif/
- 交流与调研演示：http://43.136.64.97/

## 本仓库定位

| 项目 | 内容 |
|---|---|
| 层级 | 设备适配器（机器人） |
| 责任 SIG | Adapter SIG |
| 许可 | Apache-2.0 |
| 站点状态 | `unitree` 待共建（SDK / DDS，待联调） |

## 站点口径

站点 `https://152.136.39.242/ousif/#adapters` 的 `unitree` 条目：需提交接口版本与实机测试证据，当前**不提供运动控制实现**。站点 S3「文旅景区与商超融合」使用 `guide.start`、`inspection.start`，首期不开放载客、编队飞行或支付开舱控制。

## 共建路径

1. 明确官方 SDK 授权、固件/接口版本与可提供的测试设备。
2. 通过 `ousif-http` / `ousif-ws` / `mqtt5` 通用通道完成遥测、两阶段回执与控制租约校验。
3. 机器人本地急停、避障与联锁必须独立于中台实现。
4. 提交 `ousif-conformance-suite` 用例并登记受控联调证据后发布。

## 协议口径（V1.0 草案）

物模型三要素、能力分级 L1–L5（V1.0 到 L4；小设备 L1–L2 即可接入）、六级 Topic 七通道、18 位设备编码（2+4+12）。详见 `ousif-protocol-spec`。

## 成熟度与边界

站点明确区分「代码能力已实现」与「厂商实机及生产安全验证待完成」。本仓库不宣称对任何厂商型号的原生兼容认证。

## 参与共建

CLA/DCO 双轨；工具包 https://github.com/OUSIF-ose/ousif-cli/releases/download/adapter-kit-v0.6.0/ousif-adapter-kit.zip ，共建任务 https://152.136.39.242/ousif/#adapters 。GitHub/Gitee 通过镜像工作流对齐。

## 许可

Apache-2.0，见 [LICENSE](LICENSE)。
