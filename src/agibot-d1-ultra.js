export const manifest = {
  id: 'agibot-d1-ultra', name: '智元 D1 Ultra · HighLevel 远遥边界演示', vendor: 'AgiBot D1 Ultra',
  protocol: 'OUSIF Teleop / vendor HighLevel SDK binding', version: '0.1.0-draft.0', status: 'simulation-ready', live: false,
  vendor_integration: 'pending-official-sdk-binding-and-on-robot-acceptance',
  capabilities: ['状态读取', '站立／趴下语义', '限速远遥', '心跳看门狗', 'SDK 控制权审计'],
  actions: ['status.query', 'robot.stand', 'robot.lie', 'robot.stop', 'safety.stop'],
  unsupported: ['ROS 原生接口', '官方导航／建图', '自动回充', 'LowLevel 关节控制', '跳跃／后空翻', '无人值守'],
  teleop: { command_ttl_ms: 250, session_timeout_ms: 1200, heartbeat_hz: 20, max_linear_x_m_s: 1.0, max_angular_z_rad_s: 0.5, lateral_supported: false },
  evidence: '用户提供的 D1 Ultra 使用与二开指南＋模拟样例；未绑定官方 C++ SDK、未做实机验收',
};

const finite = (value) => typeof value === 'number' && Number.isFinite(value);

export class AgiBotD1UltraAdapter {
  constructor() { this.manifest = manifest; this.connected = false; }
  async initialize() { this.connected = true; }
  async connect() { if (process.env.OUSIF_ALLOW_LIVE === 'true') throw new Error('Live D1 transport requires the reviewed official HighLevel SDK binding'); this.connected = true; }
  async disconnect() { this.connected = false; }
  async healthCheck() { return { status: 'simulation', live: false, control_mode: 'HighLevel-boundary-only' }; }
  supports(action) { return manifest.actions.includes(action); }
  supportsTeleop() { return true; }
  parseMessage({ message }) {
    if (message?.interface !== 'ousif.d1.state.v1' || !message?.state || !message?.observed_at) {
      return { kind: 'invalid', simulation: true, notice: 'D1 状态必须使用 ousif.d1.state.v1；未登记的 SDK 字段不会自动映射' };
    }
    return {
      kind: 'telemetry', cluster: 'C-02', name: 'd1.highlevel.state', observed_at: message.observed_at,
      properties: {
        rpy: message.state.rpy || null, quaternion: message.state.quaternion || null,
        imu: message.state.imu || null, joints: message.state.joints || null,
        sdk_control_active: message.state.sdk_control_active ?? null,
        battery_percent: message.state.battery_percent ?? null,
      },
      source_rate_hz: message.source === 'lowlevel' ? 500 : 50,
      simulation: true, vendor_mapping_status: 'pending_official_sdk_review',
    };
  }
  buildTeleopCommand(input) {
    const linear = input.linear_x_m_s;
    const angular = input.angular_z_rad_s;
    if (!finite(linear) || !finite(angular)) throw new RangeError('linear_x_m_s and angular_z_rad_s must be finite numbers');
    if (input.lateral_y_m_s) throw new RangeError('D1 Ultra lateral motion is not declared by this adapter');
    if (Math.abs(linear) > manifest.teleop.max_linear_x_m_s) throw new RangeError('D1 project linear speed limit exceeded');
    if (Math.abs(angular) > manifest.teleop.max_angular_z_rad_s) throw new RangeError('D1 project angular speed limit exceeded');
    return {
      interface: 'ousif.d1.teleop.v1', sequence: input.sequence,
      linear_x_m_s: linear, angular_z_rad_s: angular,
      ttl_ms: manifest.teleop.command_ttl_ms, heartbeat_hz: manifest.teleop.heartbeat_hz,
      sdk_binding: 'OFFICIAL_HIGHLEVEL_REVIEW_REQUIRED', vendor_method: null,
      simulation: true,
    };
  }
  encapsulateMessage(envelope) {
    const primitives = {
      'robot.stand': 'stand', 'robot.lie': 'lie', 'robot.stop': 'zero_velocity',
      'safety.stop': 'stop_and_lie', 'status.query': 'read_state',
    };
    return {
      interface: 'ousif.d1.highlevel.v1', primitive: primitives[envelope.name] || null,
      transaction_id: envelope.transaction_id, sdk_binding: 'OFFICIAL_HIGHLEVEL_REVIEW_REQUIRED',
      vendor_method: null, live_valid: false, simulation: true,
      safety: envelope.name === 'safety.stop'
        ? '模拟停止并趴下；实机急停仍须按官方 L1+R1／APP 流程演练'
        : 'HighLevel 语义预览，不是官方 SDK 函数签名',
    };
  }
  async dispatch(envelope) {
    if (!this.supports(envelope.name)) throw new Error('D1 adapter does not declare this action');
    return { accepted: true, simulation: true, vendor_transaction_id: null, vendor_message: this.encapsulateMessage(envelope), notice: '已生成 D1 HighLevel 语义预览；未调用 SDK 或真实机器人。' };
  }
}
export const createAdapter = () => new AgiBotD1UltraAdapter();
export default createAdapter();
