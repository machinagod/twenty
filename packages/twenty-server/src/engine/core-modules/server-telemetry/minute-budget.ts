type MinuteBudgetArgs = {
  perMinute: number;
  burst: number;
  now?: () => number;
};

export class MinuteBudget {
  private left: number;
  private refilledAt: number;
  private readonly perMinute: number;
  private readonly burst: number;
  private readonly now: () => number;

  constructor({ perMinute, burst, now = Date.now }: MinuteBudgetArgs) {
    this.perMinute = perMinute;
    this.burst = burst;
    this.now = now;
    this.left = burst;
    this.refilledAt = now();
  }

  // Returns how many of the wanted ones may go
  take(wanted: number): number {
    const now = this.now();

    this.left = Math.min(
      this.burst,
      this.left + ((now - this.refilledAt) / 60_000) * this.perMinute,
    );
    this.refilledAt = now;

    const granted = Math.min(wanted, Math.floor(this.left));

    this.left -= granted;

    return granted;
  }
}
