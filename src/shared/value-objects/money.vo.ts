import { ValueObject } from '../domain/value-object.base';

interface MoneyProps {
  amount: number;
  currency: string;
}

export class Money extends ValueObject<MoneyProps> {
  constructor(amount: number, currency = 'VND') {
    if (amount < 0) throw new Error('Amount cannot be negative');
    if (!Number.isFinite(amount)) throw new Error('Amount must be a finite number');
    super({ amount, currency });
  }

  get amount(): number {
    return this.props.amount;
  }

  get currency(): string {
    return this.props.currency;
  }

  add(other: Money): Money {
    if (this.currency !== other.currency) throw new Error('Cannot add different currencies');
    return new Money(this.amount + other.amount, this.currency);
  }

  subtract(other: Money): Money {
    if (this.currency !== other.currency) throw new Error('Cannot subtract different currencies');
    return new Money(this.amount - other.amount, this.currency);
  }

  multiply(factor: number): Money {
    return new Money(Math.round(this.amount * factor), this.currency);
  }

  toString(): string {
    return `${this.amount.toLocaleString('vi-VN')} ${this.currency}`;
  }
}
