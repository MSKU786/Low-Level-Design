class User {
  constructor(private readonly name: string, private readonly age: number) {}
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
}

class Expense {
  readonly id: string;
  
  constructor(private readonly paidBy: User, private readonly participants: User[], amount: number) {
    this.id = crypto.randomUUID();
  }
}

class UserRepo {
  fetchById() {}

  create() {}
}

class ExpenseRepo {
  fetchById() {
    return;
  }

  create(groupId, amount, description) {}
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
  private map = new Map();

  
}

class ExpenseManager {
  userRepo = new UserRepo();
  balanceRepo = new BalanceRepo();
  expenseRepo = new ExpenseRepo();
  groupRepo = new GroupRepo();

  constructor(private userId: string) {}

  addExpense(groupId, amount, description) {
    validateExpense(groupId, amount);
    this.expenseRepo.create(groupId, amount, description);
    const participants = this.groupRepo.getFriends(groupId);
    const share = amount / participants.length;
    for (const p of participants) {
      if (p === this.userId) continue;
      this.updateBalance(this.userId, p, share); // p owes this.userId
    }
  }

  private updateBalance(this.userId, p, share) {
    this.balanceRepo.addCredit(this.userId, p, share);
    this.balanceRepo.addDebit(this.userId, p, share);
  }

  getbalance() {
    return  this.balanceRepo.getDebitBalance() - this.balanceRepo.getCreditBalance() ;
  }
}
