export const manifest = {
  id: 'agibot-aimrt', name: '智元 AimDK／ROS 2 任务边界演示', vendor: 'AgiBot scenario',
  protocol: 'AimDK / ROS 2 / AimRT boundary', version: '0.1.0-draft.0', status: 'simulation-ready', live: false,
  vendor_integration: 'pending-sdk-version-model-and-on-robot-validation',
  capabilities: ['能力声明', '任务级状态', '高层导览任务预览'],
  actions: ['status.query', 'guide.start', 'inspection.start'],
  unsupported: ['关节控制', '速度控制', '自主导航实机执行', '绕过本地急停'],
  evidence: '官方 AimDK／AimRT 公开资料＋模拟任务；未连接机器人',
};

export class AgiBotAimrtAdapter {
  constructor() { this.manifest = manifest; }
  async initialize() {}
  async connect() {}
  async disconnect() {}
  async healthCheck() { return { status: 'simulation', live: false }; }
  supports(action) { return manifest.actions.includes(action); }
  parseMessage({ message }) {
    if (message?.interface !== 'ousif.robot.task.v1' || !message?.task_id || !message?.state) {
      return { kind: 'invalid', simulation: true, notice: '请使用 OUSIF 任务边界消息；未登记的 ROS 2 Topic 或 AimDK 方法不会自动映射' };
    }
    return {
      kind: 'task_progress', cluster: 'C-05', name: 'robot.task.state', task_id: message.task_id,
      state: message.state, progress: message.progress ?? null, diagnostics: message.diagnostics || null,
      simulation: true, vendor_mapping_status: 'pending_official_interface_review',
    };
  }
  encapsulateMessage(envelope) {
    return {
      interface: 'ousif.robot.task.v1', task_id: envelope.transaction_id,
      task: { type: envelope.name, arguments: envelope.payload },
      middleware: { runtime: 'ROS 2 / AimRT candidate', connected: false },
      vendor_topic: null, vendor_method: null, live_valid: false,
      safety: '本地急停、避障、联锁与运动控制保持在本体侧；本文件不生成关节或速度指令',
    };
  }
  async dispatch(envelope) {
    if (!this.supports(envelope.name)) throw new Error('AgiBot boundary does not declare this action');
    return { accepted: true, simulation: true, vendor_transaction_id: null, vendor_message: this.encapsulateMessage(envelope), notice: '已生成高层任务预览；未调用 AimDK、ROS 2 或真实机器人。' };
  }
}
export const createAdapter = () => new AgiBotAimrtAdapter();
export default createAdapter();
