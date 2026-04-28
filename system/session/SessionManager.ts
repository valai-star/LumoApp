export class SessionManager {
  static context: any = {};

  static reset() {
    this.context = {};
  }

  static update(partial: any) {
    this.context = { ...this.context, ...partial };
  }

  static get() {
    return this.context;
  }
}
