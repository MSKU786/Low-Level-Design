class User {
  name: string;
  age: number;
}

class Group {
  id: string;
  name: string;
  description: string;
  user: User[];
  expense: Expense[];
}

class Expense {
  id: string;
  paidBy: User;
  amount: number;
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

class BalanceRepo {
  // addCredit
  private debit = new Map();
  private credit = new Map();

  addCredit(paidBy, p, share) {
    const creditMap = this.credit.get(p);
    creditMap.set(paidBy, (creditMap.get(p) || 0) + share);
  }

  addDebit(paidBy, p, share) {
    const debiitMap = this.debit.get(paidBy);
    debiitMap.set(p, (debiitMap.get(p) || 0) + share);
  }

  fetchByUserId() {
    // fetch list of from debit
    // fetch list of credit
    // merge them
  }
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
