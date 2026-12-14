class User {
  constructor(readonly id: string, readonly name: string, private readonly age: number) {}
}

class Group {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly users: User[];
  readonly expense:  Expense[];

  constructor(name: string, desc: string, users: User[]) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.description = desc;
    this.users = users;
    this.expense = [];
  }

  hasMember(userId: string) {
    return this.users.some((u) => u.id === userId)
  }
}

class Expense {
  readonly id: string;
  
  constructor( readonly paidBy: string, readonly groupId: string,  readonly participants: User[], amount: number) {
    this.id = crypto.randomUUID();
  }
}

class UserRepo {
  fetchById() {}

  create() {}
}


class GroupRepo {
  fetchById() {}

  create(name, friends) {}

  getFriends(groupId) {}
}

class Balance {
  updateBalance() {}

  getBalance() {}
}


class BalanceSheet {
  private balances = new Map<string, Map<string, number>>();

  private row(userId: string): Map<string, number> {
    if (!this.balances.has(userId)) this.balances.set(userId, new Map());
    return this.balances.get(userId)!;
  }

  record(creditor: string, debtor: string, amount: number): void {
    const c = this.row(creditor);
    const d = this.row(debtor);
    c.set(debtor, (c.get(debtor) ?? 0) + amount);
    d.set(creditor, (d.get(creditor) ?? 0) - amount);
  }

  balancesOf(userId: string): Map<string, number> {
    return this.row(userId);
  }
}

class ExpenseManager {
  userRepo = new UserRepo();
  balance = new BalanceSheet();
  groupRepo = new GroupRepo();

  constructor(private userId: string) {}

  addExpense(groupId, amount, description, participants) {

    const group = this.groupRepo.getGroup(groupId);

    validateExpense(group, amount);
    
    for (let id of [this.userId, ...participants]) {
      if (group.hasMember(id)) {
        throw new Error("Wrong group selected")
      }
    }
    
    const expense = new Expense(this.userId, group.id, participants, amount);
    group.expense.push(expense);

    const share = amount / participants.length;
    for (const p of participants) {
      if (p === this.userId) continue;
      this.balance.record(this.userId, p, share); // p owes this.userId
    }

    return expense;
  }

  private updateBalance(this.userId, p, share) {
    this.balanceRepo.addCredit(this.userId, p, share);
    this.balanceRepo.addDebit(this.userId, p, share);
  }

  getbalance() {
    return  this.balanceRepo.getDebitBalance() - this.balanceRepo.getCreditBalance() ;
  }
}
