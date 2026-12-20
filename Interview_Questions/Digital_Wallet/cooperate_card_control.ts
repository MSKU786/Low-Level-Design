class Card {
  id: string;
  employeeId: string;
  private limit: number;
  private status: CardStatus;

  constructor(employeeId: string, limit: number) {
    this.id = crypto.randomUUID();
    this.employeeId = employeeId;
    this.limit = limit;
    this.status = CardStatus.UNFREEZE;
  }

  getCardStatus() {
    return this.status;
  }

  setCardStatus(status: CardStatus) {
    this.status = status;
  }

  getLimit() {
    return this.limit;
  }
}

enum CardStatus {
  FREEZE,
  UNFREEZE,
  INACTIVE,
}

class Employee {
  constructor(
    readonly id: string,
    readonly name: string,
  ) {}
}

class CardManager {
  private cardMap: Map<string, Card>;

  constructor() {
    this.cardMap = new Map();
  }

  getCard(employeeId: string) {
    return this.cardMap.get(employeeId);
  }

  issueNewCard(employeeId: string, limit: number) {
    const card = new Card(employeeId, limit);
    const existingCard = this.cardMap.get(employeeId);
    if (existingCard) {
      throw new Error('Card already exisat');
    }

    this.cardMap.set(employeeId, card);
    return card;
  }

  updateCardStatus(employeeId: string, status: CardStatus) {
    const existingCard = this.cardMap.get(employeeId);
    if (!existingCard) {
      throw new Error("Card doesn't exisat");
    }

    existingCard.setCardStatus(status);
  }

  checkCardStatus(employeeId: string) {
    const existingCard = this.cardMap.get(employeeId);
    if (!existingCard) {
      throw new Error("Card doesn't exisat");
    }

    return existingCard.getCardStatus();
  }
}

interface PaymentRecord {
  id: string;
  cardId: string;
  status: PaymentStatus;
  amount: number;
  createTimestamp: Date;
  reason: string;
  paymentTo: string;
}

enum PaymentStatus {
  SUCCESS,
  FAILED,
  PENDING,
  APPROVED,
  DECLINED,
}

class Payments {
  paymentHistory = [];

  addRecord(record: PaymentRecord) {}
}

class PaymentManager {
  paymentMap: Map<cardId, Payments>;

  constructor(private cardManager: CardManager) {
    this.paymentMap = new Map();
  }

  authorize(employeeId: string, amount: number, toDetails: string) {
    const card = this.cardManager.getCard(employeeId);
    if (!card) {
      throw new Error("Card doens't exist");
    }

    const record: PaymentRecord = {
      id: crypto.randomUUID(),
      cardId: card.id,
      status: PaymentStatus.PENDING,
      amount: amount,
      createTimestamp: new Date(Date.now()),
      reason: '',
      paymentTo: toDetails,
    };

    try {
      // check card status and amount
      this.validateCardAndAmount(card, amount);

      // check  merchant

      record.status = PaymentStatus.APPROVED;
    } catch (err) {
      record.status = PaymentStatus.DECLINED;
    }

    const payments = this.paymentMap.get(card.id) || new Payments();
    payments.addRecord(record);
    return record;
  }

  private validateCardAndAmount(card: Card, amount: number) {
    if (
      card.getCardStatus() == CardStatus.FREEZE ||
      card.getCardStatus() == CardStatus.INACTIVE
    ) {
      throw new Error('Card inactive or frozen');
    }

    if (card.getLimit() < amount) {
      throw new Error('Amount too big');
    }
  }
}
