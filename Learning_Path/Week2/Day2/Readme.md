Core Idea: Inheritance says 'X is a Y', A Dog is an Animal. Composition has 'X has a Y', A Car has an Engine. Both model relationships, but composition is more flexible. The classic advice: Favor composition over inheritance. But know when inheritance is the right call.


Inheritance (is-a): Fixed at compile time, One parent only (TS/JS), Subclass is tightly coupled to parent. Changing parent can break all children. Good for: stable, shallow hierarchies where substitutability matters.

Composition (has-a): Flexible at runtime, Combine any number of behaviours. Swap pieces without affecting others. Good for: Capabilities that vary independently, behaviours that mix-and-match.


X The Trap: Modeling a real-world "is-a" relationship directly as inheritance. "A Manager is an Employee" feels right, but when manager needs different payroll, different permission, AND different reporting, you end up overriding everything. The "is-a" was a lie.

The Test: Would you use the subclass wherever the parent is used, with identical behaviour for inherited methods? If yes -> inheritance, if the subclass overrides most things or adds restrictions -> composition.


The Decision Framework:
Use Inheritance when: the relationship is genuinely "is-a", the hierarchy is shallow (2 levels max), the subclass truly substitutes for the parent (LSP) and the parent is stable.

Use Composition when: capabilities vary independently, you need multiple behaviours mixed together, behaviours might change at runtime, or the hierarchy would go deeper than 2 levels.
