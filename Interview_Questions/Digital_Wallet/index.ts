/*
Requirements

Create a wallet for a user. Each user can have only one.
Deposit money into a wallet.
Withdraw money from a wallet.
Transfer money from one wallet to another.
Get the current balance.
Get a wallet's transaction history, newest first.

Rules

A balance can never go below zero.
A transfer either completes fully or changes nothing.
A transfer appears in both users' histories.

*/

class Ledger {
  constructor(
    private readonly from: string,
    private readonly to: string,
    private readonly amount: number,
  ) {}

  getDetails() {
    return `{Amount ${this.amount} moved from ${this.from} id to ${this.to} id`;
  }
}

class WalletManager {
  userMap: Map<string, User>;
  walletMap: Map<string, Wallet>;
  ledgerMap: Map<string, Ledger[]>;

  constructor(userMap: Map<string, User>, walletMap: Map<string, Wallet>) {
    this.userMap = userMap;
    this.walletMap = walletMap;
    this.ledgerMap = new Map();
    this.transactionMap = new Map();
  }

  deposit(userId, amount) {
    const user = this.userMap.get(userId);

    if (!user) {
      throw new Error('From user not found');
    }

    const walletId = user?.walletId;

    if (!walletId) {
    }

    const wallet = this.walletMap.get(walletId);
    wallet?.updateBalance(amount);
  }

  withdraw(userId, amount) {
    const user = this.userMap.get(userId);

    if (!user) {
      throw new Error('From user not found');
    }

    const walletId = user?.walletId;

    if (!walletId) {
      throw new Error('Wallet not found');
    }

    const wallet = this.walletMap.get(walletId);
    wallet?.updateBalance(-1 * amount);
  }

  transferMoney(fromUserId: string, toUserId: string, amount: number) {
    const fromUser = this.userMap.get(fromUserId);
    if (!fromUser) {
      throw new Error('From user not found');
    }

    const toUser = this.userMap.get(toUserId);
    if (!toUser) {
      throw new Error('To user not found');
    }

    const fromWallet = this.walletMap.get(fromUser.walletId);
    if (!fromWallet) {
      throw new Error('From wallet not found');
    }

    const toWallet = this.walletMap.get(toUser.walletId);
    if (!toWallet) {
      throw new Error('To wallet not found');
    }

    const FromLedger = new Ledger(fromUserId, toUserId, amount);
    const toLedger = new Ledger(toUserId, fromUserId, -1 * amount);
    try {
      fromWallet.updateBalance(amount);
      toWallet.updateBalance(-amount);
    } catch (err) {
      // compensatory action needed.
    }

    this.ledgerMap.set(
      fromUserId,
      (this.ledgerMap.get(fromUserId) || []).push(FromLedger),
    );
    this.ledgerMap.set(
      toUserId,
      (this.ledgerMap.get(toUserId) || []).push(toLedger),
    );
  }

  getBalance(userId) {
    // check whether user exit or not
    // grab the wlalet id
    // check whether wallet exist or not
    // fetch the balacne from wallet

    const user = this.userMap.get(userId);
    if (!user) {
      throw new Error('From user not found');
    }

    const walletId = user?.walletId;

    if (!walletId) {
      throw new Error('Wallet not found');
    }

    const wallet = this.walletMap.get(walletId);
    return wallet?.getBalance();
  }

  transactionHistory(userId) {
    const user = this.userMap.get(userId);

    if (!user) {
      throw new Error('From user not found');
    }

    const history = [];

    const ledger = this.ledgerMap.get(userId);

    for (let i = 0; i < ledger?.length; i++) {
      history.push(ledger[i].getDetails());
    }

    return history;
  }

  initalizeWallet(userId: string, amount = 0): Wallet | Error {
    const user = this.userMap.get(userId);

    if (!user) {
      return new Error('No user found');
    }

    const wallet = new Wallet(amount);
    this.walletMap.set(wallet.getId(), wallet);

    user.walletId = wallet.getId();
    return wallet;
  }
}

class User {
  name: string;
  id: string;
  createTimestamp: Date;
  walletId: null | string;

  constructor(name: string) {
    this.name = name;
    this.id = crypto.randomUUID();
    this.createTimestamp = new Date(Date.now());
    this.walletId = null;
  }

  setWalletId(walletId: string) {
    this.walletId = walletId;
  }
}

class Wallet {
  private currentBalance: number;
  private id: string;

  constructor(initialBalance = 0) {
    this.id = crypto.randomUUID();
    this.currentBalance = initialBalance;
  }

  getId() {
    return this.id;
  }

  private setBalance(updateBalance: number) {
    this.currentBalance = updateBalance;
  }

  updateBalance(amount: number): Error | null {
    const updatedAmount = this.currentBalance + amount;
    if (updatedAmount > 0) {
      this.setBalance(updatedAmount);
      return null;
    }

    return new Error('Wrong amount');
  }

  getBalance() {
    return this.currentBalance;
  }
}
