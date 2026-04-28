import { DecisionLog } from "./DecisionLog";
import { ErrorLog } from "./ErrorLog";
import { EventTrace } from "./EventTrace";
import { PerformanceLog } from "./PerformanceLog";

export class ObservabilityHub {
  static log(type: string, payload: any) {
    DecisionLog.record(type, payload);
    EventTrace.trace(type, payload);
  }

  static error(err: any) {
    ErrorLog.record(err);
  }

  static perf(label: string, data: any) {
    PerformanceLog.record(label, data);
  }
}
