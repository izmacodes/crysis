export class TvModeController {
  public active = false;
  constructor(_options?: any) {}
  public updatePanelKeys(_keys: string[]): void {}
  public toggle(_force?: boolean): void {
    this.active = !this.active;
  }
  public destroy(): void {}
}
