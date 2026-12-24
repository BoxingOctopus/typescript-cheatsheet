// @title Class members
// @note `private` is a compile-time promise. `#name` is private in the running JavaScript as well.
class Account {
  readonly id = crypto.randomUUID();
  static count = 0;
  private notes: string[] = [];
  #balance = 0;

  get balance() { return this.#balance; }
  protected log(line: string) { this.notes.push(line); }

  deposit(amount: number): this {   // chainable
    this.#balance += amount;
    this.log(`+${amount}`);
    return this;
  }
}

new Account().deposit(50).deposit(25).balance;
new Account().notes;
//! 2341
