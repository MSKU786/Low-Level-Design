CORE IDEA: Polymorphism means "many forms" - the same interface, different behaviour behind it. You've been using it since Day 2 (Strategy pattern). Generics take it further - they let you write code that works with any type while keeping full type safety. Together, they eliminate duplication without sacrificing correctness.


SubType Polymorphism: Different classes, same interface. PaymentStrategy.pay() - UPI, Card, COD all behave differently. We are using this since Day 2

Parametric (Generics): Code that works with ANY type. Repository<T> stores Users, Order and Products - same logic, different types, fully type safe.

Ad-hoc (Overloading): Same function name, different parameter types. Typescript supports this via function overload signatures.

Generic Constraints: <T extends HasId> accept any type but only if it has an id field. Flexibility with guardrails.

X The Problem Generics Solve: You build UserRepository with save/find/delete. Then you need OrderRepository with identical logic. Then ProductRepository, Three classes, same code, different types. Without generics, you either duplicate or use any and lose type safety.

The Generic Solution: Build Repository<T> once. Use it as Repository<User>, Repository<Order>, Repository<Product>. One implementation, full type safety, zero duplication.
