Abstraction:

CORE IDEA: Both abstract classes and interfaces define contracts. The difference: an abstract class can provide shared implementation (template methods, default behaviour, shared state), while an interface is a pure contract with zero implementation. Choose based on whether subclasses need shared code or just a shared shape.


Abstract Class: Can have implemented methods + abstract ones. Can hold state (fields). Single inheritance only, use when subclasses share behaviour, not just shape.
Think: "Base class with holes to fill in"

Interface: Pure shape - no implementation, no state, Multiple interfaces allowed. Use when you need a contract that many unrelated classes can implement.
Think: Capability Badge


The Practical Rule: Start with the interface, Upgrade to abstract class only when you find yourself duplicating the same implementation across different classes that share a logical "is-a" relationship. Interfaces are lighter, more flexible and composable.


When abstract class Shines -> The template method pattern

Template Method: The abstract class defines the algorithm skeleton. Subclasses fill in the specific steps, overall flow is always fixed as per template, only the details vary. This is one of the patterns where abstract classes are clearly better than interfaces
