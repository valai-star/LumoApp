export class FusionEngine {
  static fuse(signal: any, policy: any) {
    return {
      type: signal.type,
      payload: signal.payload,
      allowed: policy.allowed,
      reason: policy.reason
    };
  }
}
