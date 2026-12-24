# 06 · Object-Oriented Programming and Design Principles

## The four pillars

| Pillar | What it means | Why it matters |
|---|---|---|
| **Encapsulation** | Keep data private and expose behaviour through methods | Objects can't be put into an invalid state from outside |
| **Abstraction** | Show *what* an object does, hide *how* | Callers depend on a simple interface, not the details |
| **Inheritance** | A class reuses and extends another (`is-a`) | Share common behaviour |
| **Polymorphism** | One interface, many implementations | Code works with new types without changes |

```java
// Polymorphism: checkout() works with any PaymentMethod, including ones added later
interface PaymentMethod { boolean pay(double amount); }

class CardPayment implements PaymentMethod {
    public boolean pay(double amount) { /* charge the card */ return true; }
}
class UpiPayment implements PaymentMethod {
    public boolean pay(double amount) { /* send a UPI request */ return true; }
}

class Checkout {
    boolean checkout(PaymentMethod method, double total) { return method.pay(total); }
}
```

### Overloading vs overriding
- **Overloading** (compile time): same method name, different parameters, in the same class.
- **Overriding** (runtime): a subclass replaces a parent method with the same signature. This is how runtime polymorphism works.

### Abstract class vs interface (Java)

| | Abstract class | Interface |
|---|---|---|
| State (fields) | Yes | Only constants |
| Constructors | Yes | No |
| Multiple inheritance | No (one parent) | Yes (many interfaces) |
| Use when | Related classes share code | Unrelated classes share a capability |

### Composition over inheritance
Prefer **has-a** over **is-a** when in doubt. A `Car` *has* an `Engine`; it isn't one. Deep inheritance trees are fragile because changing a parent can break every child.

## SOLID principles

1. **S: Single Responsibility.** A class should have one reason to change. Split `UserService` that also sends emails into `UserService` + `EmailService`.
2. **O: Open/Closed.** Open for extension, closed for modification. Add a new `PaymentMethod` class instead of adding another `if` to a giant switch.
3. **L: Liskov Substitution.** A subclass must work anywhere its parent does. The classic violation: `Square extends Rectangle` breaks code that sets the width and height independently.
4. **I: Interface Segregation.** Many small interfaces beat one large one. Don't force a `Printer` to implement `fax()`.
5. **D: Dependency Inversion.** Depend on abstractions, not concrete classes. Pass a `PaymentMethod` in (dependency injection) instead of creating a `CardPayment` inside the class. This also makes testing easy.

## Other principles worth naming
- **DRY:** Don't Repeat Yourself (but don't merge code that only *looks* similar).
- **KISS:** Keep It Simple.
- **YAGNI:** You Aren't Gonna Need It; don't build features before they are needed.

## Common design patterns

| Pattern | Problem it solves | Real example |
|---|---|---|
| **Singleton** | Exactly one shared instance | Config, logger (use sparingly: it's global state) |
| **Factory** | Create objects without naming the concrete class | `PaymentFactory.create("upi")` |
| **Builder** | Build objects with many optional fields | `new Pizza.Builder().size(L).cheese().build()` |
| **Strategy** | Swap algorithms at runtime | Different pricing or sorting strategies |
| **Observer** | Notify many listeners of a change | Event listeners, pub/sub |
| **Adapter** | Make an incompatible interface fit | Wrapping a third-party SDK |
| **Decorator** | Add behaviour without subclassing | Java I/O streams, Express middleware |
| **Repository** | Hide how data is stored | `UserRepository.findById()` over SQL |

## Interview tips
- Give a **real example** for each pillar, not just a definition.
- For low-level design questions (parking lot, library system, elevator): list the entities → their responsibilities → relationships → key methods, then apply SOLID.

**Further reading:** *Head First Design Patterns* · *Clean Code* (Robert C. Martin) · [Refactoring Guru: design patterns](https://refactoring.guru/design-patterns)
