interface Rules {
  evaluate(booking: Booking): true | Error;
}

class HotelCap implements Rules {
  maximumValue: number;

  constructor(private maximumValue: number) {}

  evaluate(booking: Booking): true | Error {
    if (booking.perPerson.limit <= this.maximumValue) return true;
    throw new Error('Maximum value surpassed');
  }
}

class HotelRating implements Rules {}

class Policy {
  private rulesByGrade = new Map<string, Rule[]>();

  constructor(
    readonly tenantId: string,
    private defaultRules: Rule[] = [],
  ) {}

  setRules(grade: string, rules: Rule[]): void {
    this.rulesByGrade.set(grade, rules);
  }

  getRules(grade: string): Rule[] {
    return this.rulesByGrade.get(grade) ?? this.defaultRules;
  }
}

class PolicyRepo {
  data = new Map<tenatId, Policy>();
  constructor() {}

  getPolicies(tenantId) {
    const data = this.data.get(tenantId) ?? null;
    return data;
  }
}

type Employee = { id: string; tenantId: string; grade: string };
type PolicyResult = { withinPolicy: boolean; violations: Violation[] };

class PolicyEngine {
  constructor(private policyRepo: PolicyRepo) {}

  check(booking: Booking, employee: Employee) {
    const policy = this.policyRepo.getPolicies(employee.tenantId);
    if (!policy) {
      return { withinPolicy: true, violations: [] };
    }

    const voilations = policy
      .getRules(employee.grade)
      .map((rule) => rule.evaluate(booking))
      .filter((v): v is Violations => v != null);

    return { withInPolicy: voilations.length === 0, voilations };
  }

  fetchEmployeePolicy(level, policies) {
    return this.policies.filter(po);
  }

  validateRules(rules, booking) {
    return true;
  }
}
