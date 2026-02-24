import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ═══════════════════════════════════════
// API BASE — change if your server is elsewhere
// ═══════════════════════════════════════
const API = window.location.hostname === "localhost"
  ? "http://localhost:4000/api"
  : "/api";

async function api(path, opts = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  return res.json();
}

// ═══════════════════════════════════════
// ROADMAP DATA (with project descriptions)
// ═══════════════════════════════════════
const ROADMAP=[{id:"phase1",phase:"Phase 1",title:"Core Computer Science Foundations",level:"foundation",sections:[{title:"How Computers Work",items:[{text:"CPU, RAM, Disk — what each does",tag:"foundation"},{text:"Binary, Hexadecimal number systems",tag:"foundation"},{text:"How a program executes (fetch-decode-execute cycle)",tag:"foundation"},{text:"Stack vs Heap memory (conceptual)",tag:"foundation"}]},{title:"Operating System Basics",items:[{text:"What is an OS",tag:"foundation"},{text:"Processes vs Threads",tag:"foundation"},{text:"Context switching",tag:"foundation"},{text:"Virtual memory basics",tag:"foundation"},{text:"File systems basics",tag:"foundation"},{text:"I/O — blocking vs non-blocking (conceptual)",tag:"foundation"},{text:"Linux CLI basics (navigate, files, permissions, grep, pipes)",tag:"foundation"}]},{title:"Networking Fundamentals",items:[{text:"OSI Model (focus on Layer 4 & 7)",tag:"foundation"},{text:"TCP vs UDP",tag:"foundation"},{text:"IP addressing, ports",tag:"foundation"},{text:"DNS resolution flow",tag:"foundation"},{text:"HTTP/1.1, HTTP/2, HTTP/3 basics",tag:"foundation"},{text:"Request-Response lifecycle",tag:"foundation"},{text:"Status codes (2xx, 3xx, 4xx, 5xx)",tag:"foundation"},{text:"TLS/SSL handshake (conceptual)",tag:"foundation"},{text:"Sockets (conceptual)",tag:"foundation"},{text:"🔨 Build: Use curl/wget to hit public APIs",tag:"foundation"}]},{title:"Data Structures",items:[{text:"Arrays & Dynamic Arrays",tag:"foundation"},{text:"Linked Lists (singly, doubly)",tag:"foundation"},{text:"Stacks & Queues",tag:"foundation"},{text:"Hash Tables (collision handling: chaining, open addressing)",tag:"foundation"},{text:"Trees — Binary Tree, BST, basics of balanced trees",tag:"foundation"},{text:"Heaps (min-heap, max-heap)",tag:"foundation"},{text:"Graphs — adjacency list, BFS, DFS",tag:"foundation"},{text:"Tries (for autocomplete/routing concepts)",tag:"foundation"}]},{title:"Algorithms (Backend-Relevant)",items:[{text:"Big-O notation (Time & Space)",tag:"foundation"},{text:"Sorting — QuickSort, MergeSort, TimSort",tag:"foundation"},{text:"Searching — Binary Search",tag:"foundation"},{text:"Hashing algorithms (conceptual)",tag:"foundation"},{text:"Recursion & backtracking basics",tag:"foundation"},{text:"Graph traversal (BFS/DFS)",tag:"foundation"}]},{title:"Version Control — Git",items:[{text:"init, add, commit, push, pull",tag:"foundation"},{text:"Branching & merging",tag:"foundation"},{text:"Conflict resolution",tag:"foundation"},{text:"Git flow (feature branches, PRs)",tag:"foundation"},{text:".gitignore, README conventions",tag:"foundation"}]}]},{id:"phase2a",phase:"Phase 2A",title:"Java — Basics to OOP",level:"foundation",sections:[{title:"Introduction & Setup",items:[{text:"What is Java — history, philosophy, WORA",tag:"foundation"},{text:"JDK vs JRE vs JVM — relationship",tag:"foundation"},{text:"Installing JDK (OpenJDK / Oracle JDK)",tag:"foundation"},{text:"Setting JAVA_HOME, PATH",tag:"foundation"},{text:"First program: HelloWorld.java",tag:"foundation"},{text:"Compilation flow: .java → javac → .class → JVM",tag:"foundation"},{text:"What is bytecode — platform-independent instructions",tag:"foundation"},{text:"javap — disassembling bytecode",tag:"foundation"},{text:"IDE setup (IntelliJ IDEA Community)",tag:"foundation"}]},{title:"JVM Architecture (First Pass)",items:[{text:"ClassLoader subsystem (Bootstrap, Extension, Application)",tag:"foundation"},{text:"Loading → Linking → Initialization",tag:"foundation"},{text:"Method Area (class metadata, static vars)",tag:"foundation"},{text:"Heap (objects live here)",tag:"foundation"},{text:"Stack (per-thread, frames)",tag:"foundation"},{text:"PC Register & Native Method Stack",tag:"foundation"},{text:"Execution Engine (Interpreter, JIT, GC intro)",tag:"foundation"}]},{title:"Data Types & Variables",items:[{text:"Primitive types: byte, short, int, long, float, double, char, boolean",tag:"foundation"},{text:"Size in memory for each",tag:"foundation"},{text:"Type casting — widening vs narrowing",tag:"foundation"},{text:"Overflow & underflow",tag:"foundation"},{text:"Wrapper classes & Autoboxing/unboxing",tag:"foundation"},{text:"Reference types vs primitive types",tag:"foundation"},{text:"String — immutable, String pool, intern()",tag:"foundation"},{text:"StringBuilder vs StringBuffer",tag:"foundation"},{text:"var keyword (Java 10+), final keyword",tag:"foundation"}]},{title:"Operators",items:[{text:"Arithmetic: +, -, *, /, %",tag:"foundation"},{text:"Relational: ==, !=, <, >, <=, >=",tag:"foundation"},{text:"Logical: &&, ||, !",tag:"foundation"},{text:"Bitwise: &, |, ^, ~, <<, >>, >>>",tag:"foundation"},{text:"Ternary operator, instanceof",tag:"foundation"},{text:"Operator precedence, == vs .equals()",tag:"foundation"}]},{title:"Control Flow",items:[{text:"if / else if / else",tag:"foundation"},{text:"switch (classic + enhanced Java 14+)",tag:"foundation"},{text:"while, do-while, for, enhanced for-each",tag:"foundation"},{text:"break, continue, labeled break",tag:"foundation"},{text:"🔨 Build: Console calculator, number guessing game",tag:"foundation"}]},{title:"Methods & Scope",items:[{text:"Method declaration, return types, parameters",tag:"foundation"},{text:"Method overloading",tag:"foundation"},{text:"Pass-by-value (Java always passes by value)",tag:"foundation"},{text:"Varargs, static vs instance methods",tag:"foundation"},{text:"Recursion (base case, stack frames, Factorial, Fibonacci)",tag:"foundation"},{text:"Scope: local, instance, class (static)",tag:"foundation"}]},{title:"OOP — Classes & Objects",items:[{text:"Defining a class, constructors (default, parameterized, copy)",tag:"foundation"},{text:"this keyword, new keyword — what happens in memory",tag:"foundation"},{text:"Object lifecycle",tag:"foundation"},{text:"🔨 Build: BankAccount class with deposit/withdraw",tag:"foundation"}]},{title:"OOP — Encapsulation & Inheritance",items:[{text:"Access modifiers: private, default, protected, public",tag:"foundation"},{text:"Getters & setters",tag:"foundation"},{text:"extends, super keyword, constructor chaining",tag:"foundation"},{text:"Method overriding, @Override",tag:"foundation"},{text:"Object class — toString(), equals(), hashCode() contract",tag:"foundation"},{text:"Upcasting & downcasting",tag:"foundation"}]},{title:"OOP — Polymorphism & Abstraction",items:[{text:"Compile-time polymorphism (overloading)",tag:"foundation"},{text:"Runtime polymorphism (overriding + dynamic dispatch)",tag:"foundation"},{text:"Abstract classes & abstract methods",tag:"foundation"},{text:"🔨 Build: Shape hierarchy with area calculation",tag:"foundation"}]},{title:"OOP — Interfaces & Enums",items:[{text:"Defining & implementing interfaces, multiple implementation",tag:"foundation"},{text:"Default, static, private methods in interfaces",tag:"foundation"},{text:"Functional interfaces (@FunctionalInterface)",tag:"foundation"},{text:"Marker interfaces (Serializable, Cloneable)",tag:"foundation"},{text:"Inner classes (static nested, non-static, local, anonymous)",tag:"foundation"},{text:"Enums with fields, constructors, methods, EnumSet/EnumMap",tag:"foundation"}]},{title:"Exception Handling",items:[{text:"Throwable hierarchy, Error vs Exception",tag:"foundation"},{text:"Checked vs Unchecked exceptions",tag:"foundation"},{text:"try-catch-finally, try-with-resources (AutoCloseable)",tag:"foundation"},{text:"throw vs throws, custom exceptions",tag:"foundation"},{text:"Exception chaining, stack trace reading",tag:"foundation"},{text:"🔨 Build: Validate transaction inputs with custom exceptions",tag:"foundation"}]}]},{id:"phase2b",phase:"Phase 2B",title:"Java — Collections, Generics, Streams",level:"intermediate",sections:[{title:"Collections — Lists",items:[{text:"Collection hierarchy: Iterable → Collection → List, Set, Queue",tag:"intermediate"},{text:"ArrayList internals: array, capacity(10), grow(1.5x), O(1) get",tag:"intermediate"},{text:"LinkedList: doubly linked nodes, O(1) add at ends",tag:"intermediate"},{text:"CopyOnWriteArrayList (thread-safe intro)",tag:"intermediate"}]},{title:"Collections — Sets & Maps",items:[{text:"HashSet (backed by HashMap), hashCode()+equals() contract",tag:"intermediate"},{text:"LinkedHashSet, TreeSet (Red-Black tree, Comparable vs Comparator)",tag:"intermediate"},{text:"HashMap DEEP DIVE: hash function, buckets, treeify(>8), load factor, resize",tag:"intermediate"},{text:"Why HashMap capacity is power of 2, rehashing process",tag:"intermediate"},{text:"LinkedHashMap (access-order for LRU), TreeMap, WeakHashMap",tag:"intermediate"},{text:"ConcurrentHashMap (segment locking → node-level CAS)",tag:"intermediate"}]},{title:"Collections — Queues & Utilities",items:[{text:"PriorityQueue (binary heap), ArrayDeque (circular array)",tag:"intermediate"},{text:"BlockingQueue (LinkedBlockingQueue, ArrayBlockingQueue), DelayQueue",tag:"intermediate"},{text:"Collections utility: sort, shuffle, unmodifiable, synchronized",tag:"intermediate"},{text:"Iterators: Iterator, ListIterator, ConcurrentModificationException",tag:"intermediate"},{text:"Fail-fast vs fail-safe iterators",tag:"intermediate"},{text:"🔨 Build: Implement your own HashMap from scratch",tag:"intermediate"}]},{title:"Generics",items:[{text:"Generic classes: class Box<T>",tag:"intermediate"},{text:"Generic methods: <T> T method(T param)",tag:"intermediate"},{text:"Bounded types: <T extends Number>",tag:"intermediate"},{text:"Wildcards: ?, ? extends T, ? super T",tag:"intermediate"},{text:"PECS rule (Producer Extends, Consumer Super)",tag:"intermediate"},{text:"Type erasure — how generics work at runtime",tag:"intermediate"},{text:"🔨 Build: Generic Repository<T> for CRUD operations",tag:"intermediate"}]},{title:"Functional Programming — Lambdas",items:[{text:"Lambda syntax: (params) -> expression",tag:"intermediate"},{text:"Effectively final variables, target typing",tag:"intermediate"},{text:"Method references (::)",tag:"intermediate"},{text:"Function<T,R>, Predicate<T>, Consumer<T>, Supplier<T>",tag:"intermediate"},{text:"UnaryOperator, BinaryOperator, composing with andThen/compose",tag:"intermediate"}]},{title:"Functional Programming — Streams & Optional",items:[{text:"Creating streams: of(), stream(), generate(), iterate()",tag:"intermediate"},{text:"Intermediate ops: filter, map, flatMap, distinct, sorted, peek",tag:"intermediate"},{text:"Terminal ops: collect, forEach, reduce, count, min, max",tag:"intermediate"},{text:"Collectors: toList, toMap, groupingBy, partitioningBy, joining",tag:"intermediate"},{text:"Parallel streams — when to use, when NOT to",tag:"intermediate"},{text:"Optional<T>: of, ofNullable, map, flatMap, orElse, orElseThrow",tag:"intermediate"},{text:"🔨 Build: Transaction filtering & aggregation pipeline",tag:"intermediate"}]}]},{id:"phase2c",phase:"Phase 2C",title:"Java — I/O, Multithreading, JVM",level:"advanced",sections:[{title:"I/O & NIO",items:[{text:"Byte Streams, Character Streams, Buffered streams",tag:"intermediate"},{text:"File I/O, Scanner, Data streams",tag:"intermediate"},{text:"NIO: Channels, Buffers, Selectors, Path/Files",tag:"intermediate"},{text:"Memory-mapped files (MappedByteBuffer)",tag:"intermediate"},{text:"🔨 Build: CSV transaction file parser & writer",tag:"intermediate"}]},{title:"Serialization",items:[{text:"Serializable, serialVersionUID, transient keyword",tag:"intermediate"},{text:"ObjectInputStream / ObjectOutputStream",tag:"intermediate"},{text:"Custom serialization: writeObject(), readObject()",tag:"intermediate"},{text:"Deserialization vulnerabilities (security awareness)",tag:"intermediate"},{text:"Alternatives: JSON (Jackson), Protocol Buffers",tag:"intermediate"}]},{title:"Reflection & Annotations",items:[{text:"Class object: Class.forName(), .class, getClass()",tag:"intermediate"},{text:"Inspecting fields, methods, constructors at runtime",tag:"intermediate"},{text:"Dynamic method invocation, performance cost",tag:"intermediate"},{text:"Meta-annotations: @Target, @Retention, @Documented",tag:"intermediate"},{text:"Custom annotations",tag:"intermediate"},{text:"🔨 Build: Custom @Validate annotation + DI container with reflection",tag:"intermediate"}]},{title:"Multithreading — Basics & Sync",items:[{text:"Creating threads: Thread class, Runnable interface",tag:"advanced"},{text:"Thread lifecycle: NEW → RUNNABLE → BLOCKED → WAITING → TERMINATED",tag:"advanced"},{text:"sleep(), join(), yield(), interrupt(), daemon threads",tag:"advanced"},{text:"Race conditions, synchronized (method & block level)",tag:"advanced"},{text:"Monitor / intrinsic lock, reentrant locking",tag:"advanced"},{text:"volatile keyword — visibility guarantee",tag:"advanced"},{text:"Happens-before relationship (Java Memory Model)",tag:"advanced"},{text:"Deadlock — detection, prevention, avoidance",tag:"advanced"}]},{title:"Locks, Atomics & Concurrent Collections",items:[{text:"ReentrantLock, ReadWriteLock, StampedLock",tag:"advanced"},{text:"Condition (await/signal), Lock vs synchronized",tag:"advanced"},{text:"AtomicInteger, AtomicLong, AtomicReference, CAS",tag:"advanced"},{text:"LongAdder, LongAccumulator (high-contention counters)",tag:"advanced"},{text:"ConcurrentHashMap, ConcurrentLinkedQueue, CopyOnWriteArrayList",tag:"advanced"}]},{title:"Executors & CompletableFuture",items:[{text:"Executor, ExecutorService, ScheduledExecutorService",tag:"advanced"},{text:"ThreadPoolExecutor: core/max pool, work queues, rejection policies",tag:"advanced"},{text:"ForkJoinPool (work-stealing algorithm)",tag:"advanced"},{text:"Future<V>, Callable<V> vs Runnable",tag:"advanced"},{text:"CompletableFuture: supplyAsync, thenApply, thenCompose, allOf",tag:"advanced"},{text:"Error handling: exceptionally, handle, whenComplete",tag:"advanced"},{text:"Synchronizers: CountDownLatch, CyclicBarrier, Semaphore",tag:"advanced"},{text:"ThreadLocal, memory leak risks, Virtual Threads (Java 21+)",tag:"advanced"},{text:"🔨 Build: Async transaction processor + Bank transfer simulator",tag:"advanced"}]},{title:"JVM Internals Deep Dive",items:[{text:"Custom ClassLoader implementation",tag:"advanced"},{text:"Heap: Young Gen (Eden, S0, S1), Old Gen, Metaspace",tag:"advanced"},{text:"GC: Mark-and-Sweep, Generational hypothesis",tag:"advanced"},{text:"GC Algorithms: Serial, Parallel, G1, ZGC, Shenandoah",tag:"advanced"},{text:"GC tuning flags: -Xms, -Xmx, -XX:+UseG1GC",tag:"advanced"},{text:"Reference types: Strong, Soft, Weak, Phantom",tag:"advanced"},{text:"JIT: C1, C2, tiered compilation, inlining, escape analysis",tag:"advanced"}]},{title:"Performance Tuning & JDBC",items:[{text:"jps, jstat, jmap, jstack, jcmd, VisualVM, JFR",tag:"advanced"},{text:"🔨 Build: Profile & optimize a Java application",tag:"advanced"},{text:"JDBC: DriverManager, Connection, PreparedStatement, ResultSet",tag:"intermediate"},{text:"SQL injection prevention, batch operations",tag:"intermediate"},{text:"Transaction management, connection pooling (HikariCP)",tag:"intermediate"},{text:"🔨 Build: Pure JDBC banking DAO layer",tag:"intermediate"},{text:"Maven: pom.xml, dependencies, build lifecycle, multi-module",tag:"intermediate"}]}]},{id:"phase2m",phase:"Phase 2M",title:"Pure Java Modules to Build",level:"intermediate",desc:"Build reusable Java modules that will later become Spring Boot REST APIs and then microservices. Each module is a standalone JAR with zero framework dependencies.",sections:[{title:"Module 1: money-engine",desc:"A precision arithmetic library for financial calculations. Handles currency representation, conversion between 150+ currencies, and banker's rounding to avoid floating-point errors. Think of it as your own mini-Joda-Money.",items:[{text:"BigDecimal-based Money class (currency, amount)",tag:"foundation"},{text:"Currency conversion logic",tag:"foundation"},{text:"Rounding strategies (HALF_UP, HALF_EVEN — banker's rounding)",tag:"foundation"}]},{title:"Module 2: account-core",desc:"Core banking account engine. Manages account lifecycle (creation → activation → freeze → closure), enforces balance invariants, and supports multiple account types (checking, savings, credit). Every financial system starts here.",items:[{text:"Account model (accountId, holder, balance, type, status)",tag:"foundation"},{text:"Deposit, withdraw, transfer operations",tag:"foundation"},{text:"Overdraft protection & validation rules",tag:"foundation"}]},{title:"Module 3: transaction-engine",desc:"The heart of the payment system. Implements double-entry bookkeeping (every debit has a matching credit), a state machine for transaction lifecycle, and idempotency keys so duplicate requests don't double-charge. This is what AmEx's core processing looks like internally.",items:[{text:"Transaction model (txnId, from, to, amount, timestamp, status)",tag:"intermediate"},{text:"Double-entry bookkeeping logic",tag:"intermediate"},{text:"Transaction state machine (PENDING → APPROVED → SETTLED/DECLINED)",tag:"intermediate"},{text:"Idempotency key generator",tag:"intermediate"}]},{title:"Module 4: rule-engine",desc:"A configurable business rules processor. Evaluates fee structures, spending limits, and eligibility criteria using a chain-of-responsibility pattern. Feed it rules like 'if amount > ₹50,000 AND merchant_category = travel, apply 2% cashback' and it executes them in order.",items:[{text:"Configurable rule evaluation (fee rules, limit rules)",tag:"intermediate"},{text:"Expression evaluator",tag:"intermediate"},{text:"Chain of Responsibility for rule execution",tag:"intermediate"}]},{title:"Module 5: ledger-core",desc:"An immutable, append-only financial ledger. Every money movement is recorded as a ledger entry (debit or credit) with the resulting balance. Supports balance recalculation from entries and end-of-day reconciliation. This is the audit trail that regulators require.",items:[{text:"Ledger entry model (debit/credit, account, amount, balance-after)",tag:"intermediate"},{text:"Immutable append-only ledger",tag:"intermediate"},{text:"Balance calculation & reconciliation logic",tag:"intermediate"}]},{title:"Module 6: notification-engine",desc:"A multi-channel notification dispatcher. Takes a notification request, selects the right channel (email for statements, SMS for OTPs, push for real-time alerts), renders a template with transaction details, and queues it for delivery.",items:[{text:"Notification model, template-based message generation",tag:"intermediate"},{text:"Channel strategy (EMAIL, SMS, PUSH)",tag:"intermediate"}]},{title:"Module 7: fraud-detector",desc:"A real-time fraud scoring pipeline. Checks velocity (too many transactions in X minutes), geo-anomalies (transaction in Delhi 2 minutes after one in Mumbai), and rule-based risk scoring. Outputs a risk score 0–100; anything above threshold triggers a block or manual review.",items:[{text:"Rule-based fraud scoring",tag:"advanced"},{text:"Velocity checks (transactions per minute)",tag:"advanced"},{text:"Geo-anomaly detection & risk scoring pipeline",tag:"advanced"}]}]},{id:"phase3",phase:"Phase 3",title:"Spring Boot (Monolith First)",level:"intermediate",sections:[{title:"Spring Fundamentals & DI",items:[{text:"IoC & DI concepts, Spring vs Spring Boot",tag:"intermediate"},{text:"Auto-configuration, @SpringBootApplication",tag:"intermediate"},{text:"Application properties/YAML, Profiles (dev, staging, prod)",tag:"intermediate"},{text:"ApplicationContext, BeanFactory, Bean lifecycle",tag:"intermediate"},{text:"@Component, @Service, @Repository, @Controller, @Configuration",tag:"intermediate"},{text:"@Autowired (constructor injection), @Qualifier, @Primary",tag:"intermediate"},{text:"Bean scopes: singleton, prototype, request, session",tag:"intermediate"}]},{title:"Spring MVC / REST",items:[{text:"DispatcherServlet architecture",tag:"intermediate"},{text:"@RestController, @GetMapping, @PostMapping, @PutMapping, @DeleteMapping",tag:"intermediate"},{text:"@PathVariable, @RequestParam, @RequestBody, @RequestHeader",tag:"intermediate"},{text:"ResponseEntity<T>, Jackson serialization (@JsonProperty, @JsonFormat)",tag:"intermediate"},{text:"Content negotiation, file upload/download",tag:"intermediate"},{text:"🔨 Build: Expose account-core as REST API",tag:"intermediate"}]},{title:"Validation & Exception Handling",items:[{text:"Bean Validation: @Valid, @NotNull, @Size, @Pattern, custom validators",tag:"intermediate"},{text:"Validation groups, cross-field validation",tag:"intermediate"},{text:"@ExceptionHandler, @RestControllerAdvice",tag:"intermediate"},{text:"Problem Details (RFC 7807), global error handler",tag:"intermediate"},{text:"🔨 Build: Standardized error responses for financial APIs",tag:"intermediate"}]},{title:"Spring Data JPA",items:[{text:"JPA spec vs Hibernate, @Entity, @Table, @Id, @GeneratedValue",tag:"intermediate"},{text:"Relationships: @OneToOne, @OneToMany, @ManyToOne, @ManyToMany",tag:"intermediate"},{text:"LAZY vs EAGER fetch, N+1 problem (JOIN FETCH, @EntityGraph)",tag:"intermediate"},{text:"JpaRepository, derived queries, @Query (JPQL & native)",tag:"intermediate"},{text:"Pagination, sorting, specifications (dynamic queries)",tag:"intermediate"},{text:"Auditing: @CreatedDate, @LastModifiedDate",tag:"intermediate"},{text:"Optimistic locking (@Version), Pessimistic locking (@Lock)",tag:"intermediate"},{text:"Flyway / Liquibase migrations",tag:"intermediate"},{text:"🔨 Build: Persist all Java modules to PostgreSQL",tag:"intermediate"}]},{title:"AOP, Testing & Config",items:[{text:"Spring AOP: @Aspect, @Before, @After, @Around, pointcuts",tag:"intermediate"},{text:"JUnit 5, Mockito, @SpringBootTest, @WebMvcTest, @DataJpaTest",tag:"intermediate"},{text:"MockMvc, Testcontainers, JaCoCo coverage",tag:"intermediate"},{text:"@Value, @ConfigurationProperties, feature flags",tag:"intermediate"},{text:"@Scheduled, @Async, custom task executor",tag:"intermediate"},{text:"🔨 Build: Full test suite + scheduled statement generation",tag:"intermediate"}]}]},{id:"phase4",phase:"Phase 4",title:"High-Level Design (HLD)",level:"advanced",sections:[{title:"Scalability & Load Balancing",items:[{text:"Vertical vs Horizontal scaling",tag:"intermediate"},{text:"Stateless vs Stateful services",tag:"intermediate"},{text:"L4 vs L7 load balancers, algorithms",tag:"intermediate"},{text:"Health checks, sticky sessions, GSLB",tag:"intermediate"}]},{title:"API Gateway & Caching",items:[{text:"API Gateway: routing, rate limiting, auth, composition",tag:"intermediate"},{text:"Cache-aside, Read-through, Write-through, Write-behind",tag:"intermediate"},{text:"Cache invalidation, TTL-based vs event-based",tag:"intermediate"},{text:"Cache stampede / thundering herd",tag:"intermediate"},{text:"Multi-layer caching (L1 local, L2 distributed), CDN",tag:"intermediate"}]},{title:"Database Scaling & CAP",items:[{text:"Read replicas, sharding strategies",tag:"advanced"},{text:"Shard key selection for financial systems",tag:"advanced"},{text:"CAP theorem, CP vs AP systems",tag:"advanced"},{text:"Consistency models: eventual, strong, linearizable",tag:"advanced"},{text:"Why financial systems need strong consistency",tag:"advanced"}]},{title:"Distributed Transactions",items:[{text:"Two-Phase Commit (2PC) and its problems",tag:"advanced"},{text:"Saga pattern: choreography vs orchestration",tag:"advanced"},{text:"Outbox pattern, idempotency keys",tag:"advanced"},{text:"Delivery guarantees: at-least/most/exactly-once",tag:"advanced"}]},{title:"Rate Limiting & Resilience",items:[{text:"Token bucket, leaky bucket, sliding window",tag:"advanced"},{text:"Circuit breaker, bulkhead, retry with backoff",tag:"advanced"},{text:"Backpressure, load shedding, graceful degradation",tag:"advanced"}]},{title:"🔨 Design Real Systems",items:[{text:"Design: Payment processing system (Stripe-like)",tag:"advanced"},{text:"Design: Digital wallet system",tag:"advanced"},{text:"Design: Credit card transaction authorization",tag:"advanced"},{text:"Design: Real-time fraud detection pipeline",tag:"advanced"},{text:"Design: Statement generation & notification system",tag:"advanced"}]}]},{id:"phase5",phase:"Phase 5",title:"Low-Level Design + Patterns",level:"intermediate",sections:[{title:"SOLID & Architecture",items:[{text:"Single Responsibility, Open/Closed, Liskov, Interface Segregation, DIP",tag:"intermediate"},{text:"Clean Architecture (Entity → Use Case → Adapter → Framework)",tag:"intermediate"},{text:"Hexagonal Architecture (Ports & Adapters)",tag:"intermediate"},{text:"Controller → Service → Repository, DTO vs Entity",tag:"intermediate"}]},{title:"Creational Patterns",items:[{text:"Singleton (thread-safe), Factory Method, Abstract Factory",tag:"intermediate"},{text:"Builder (Lombok @Builder), Prototype",tag:"intermediate"}]},{title:"Structural Patterns",items:[{text:"Adapter, Decorator, Proxy (Spring AOP connection)",tag:"intermediate"},{text:"Facade, Composite, Bridge",tag:"intermediate"}]},{title:"Behavioral Patterns",items:[{text:"Strategy (payment selection), Observer (events)",tag:"intermediate"},{text:"Chain of Responsibility (fraud pipeline)",tag:"intermediate"},{text:"Template Method, Command, State (txn state machine)",tag:"intermediate"}]},{title:"DDD & Object Modeling",items:[{text:"UML: Class, Sequence, Activity, State diagrams",tag:"intermediate"},{text:"Entities, Value Objects, Aggregates, Bounded Contexts",tag:"advanced"},{text:"Domain events, repositories (DDD), context mapping",tag:"advanced"},{text:"Code smells & refactoring to patterns",tag:"intermediate"}]},{title:"🔨 HLD → LLD → Code",items:[{text:"Exercise 1: Payment Gateway (HLD → LLD → Code)",tag:"advanced"},{text:"Exercise 2: Rewards Engine (HLD → LLD → Code)",tag:"advanced"},{text:"Exercise 3: Dispute Resolution (HLD → LLD → Code)",tag:"advanced"},{text:"Exercise 4: Credit Limit Mgmt (HLD → LLD → Code)",tag:"advanced"}]}]},{id:"phase6",phase:"Phase 6",title:"Database Engineering (PostgreSQL)",level:"advanced",sections:[{title:"SQL Fundamentals",items:[{text:"DDL, DML, JOINs, Subqueries, CTEs",tag:"foundation"},{text:"Window functions: ROW_NUMBER, RANK, LAG, LEAD",tag:"intermediate"},{text:"Views, materialized views",tag:"intermediate"}]},{title:"ACID & Transactions",items:[{text:"ACID properties in PostgreSQL",tag:"intermediate"},{text:"Isolation levels: READ COMMITTED, REPEATABLE READ, SERIALIZABLE",tag:"intermediate"},{text:"Choosing isolation for financial transactions",tag:"intermediate"}]},{title:"Indexing Deep Dive",items:[{text:"B-Tree, Hash, GiST, GIN, BRIN index types",tag:"intermediate"},{text:"Multi-column, covering, partial, expression indexes",tag:"intermediate"},{text:"Index-only scans, CONCURRENTLY, when indexes hurt",tag:"intermediate"}]},{title:"Query Planner & MVCC",items:[{text:"EXPLAIN ANALYZE, execution plans, scan & join types",tag:"advanced"},{text:"MVCC: xmin/xmax, snapshot isolation, dead tuples",tag:"advanced"},{text:"VACUUM, AUTOVACUUM, transaction ID wraparound",tag:"advanced"}]},{title:"Locks & Connection Pooling",items:[{text:"Row locks, advisory locks, deadlock detection",tag:"advanced"},{text:"PgBouncer, HikariCP, pool sizing formula",tag:"advanced"}]},{title:"🔨 Financial Schema Design",items:[{text:"Account, Transaction, Ledger table design",tag:"production"},{text:"Idempotency key, audit trail, temporal tables",tag:"production"},{text:"Partitioning by date, CHECK constraints, triggers",tag:"production"},{text:"pg_stat_statements, PostgreSQL config tuning",tag:"production"}]}]},{id:"phase7",phase:"Phase 7",title:"API Design",level:"intermediate",sections:[{title:"REST API Design",items:[{text:"Resources, URIs, HTTP methods, status codes",tag:"intermediate"},{text:"Pagination (offset vs cursor), filtering, sorting",tag:"intermediate"},{text:"Versioning: URI, header, query parameter",tag:"intermediate"},{text:"OpenAPI 3.0 / Swagger, RFC 7807 errors",tag:"intermediate"},{text:"🔨 Build: Full OpenAPI spec for financial APIs",tag:"intermediate"}]},{title:"gRPC & GraphQL",items:[{text:"Protocol Buffers, gRPC vs REST decision matrix",tag:"advanced"},{text:"GraphQL — when it makes sense",tag:"advanced"}]}]},{id:"phase8",phase:"Phase 8",title:"Security (JWT, OAuth2, Spring Security)",level:"advanced",sections:[{title:"Security Fundamentals",items:[{text:"Auth vs Authz, hashing (bcrypt), encryption (AES/RSA)",tag:"intermediate"},{text:"HTTPS/TLS, OWASP Top 10",tag:"intermediate"}]},{title:"JWT & OAuth2",items:[{text:"JWT structure, signing (HMAC/RSA), claims",tag:"intermediate"},{text:"Access + Refresh token lifecycle, revocation",tag:"intermediate"},{text:"OAuth2: Auth Code (PKCE), Client Credentials, OIDC",tag:"advanced"}]},{title:"Spring Security Deep Dive",items:[{text:"Security filter chain, UserDetailsService, PasswordEncoder",tag:"advanced"},{text:"@PreAuthorize, CORS, CSRF, stateless sessions",tag:"advanced"},{text:"Spring Security with JWT + OAuth2 Resource Server",tag:"advanced"},{text:"🔨 Build: Complete auth system for financial API",tag:"advanced"}]},{title:"API Protection & Secrets",items:[{text:"Rate limiting, API keys, IP whitelisting, HMAC signing",tag:"production"},{text:"PCI-DSS awareness, Vault, AWS Secrets Manager",tag:"production"}]}]},{id:"phase9",phase:"Phase 9",title:"Caching (Redis)",level:"advanced",sections:[{title:"Redis Fundamentals",items:[{text:"Data structures, CLI, persistence (RDB/AOF)",tag:"intermediate"},{text:"Redis vs Memcached",tag:"intermediate"}]},{title:"Redis Internals",items:[{text:"Single-threaded event loop, eviction policies",tag:"advanced"},{text:"Redis Cluster (hash slots), Sentinel (HA)",tag:"advanced"}]},{title:"Caching Patterns",items:[{text:"Cache-aside, write-through, write-back, TTL with jitter",tag:"advanced"},{text:"When NOT to cache, Spring Data Redis, @Cacheable",tag:"advanced"}]},{title:"🔨 Advanced Redis",items:[{text:"Distributed locking (Redlock), rate limiting, Lua scripts",tag:"production"},{text:"🔨 Cache accounts, rates, distributed rate limiter",tag:"production"}]}]},{id:"phase10",phase:"Phase 10",title:"Messaging & Events",level:"advanced",sections:[{title:"Fundamentals",items:[{text:"Producer → Broker → Consumer, Pub/Sub vs Queues",tag:"intermediate"},{text:"Ordering, deduplication, dead letter queues",tag:"intermediate"}]},{title:"Apache Kafka",items:[{text:"Brokers, Topics, Partitions, Offsets, Consumer Groups",tag:"advanced"},{text:"Exactly-once semantics, log compaction, Schema Registry",tag:"advanced"},{text:"Spring Kafka: @KafkaListener, KafkaTemplate",tag:"advanced"}]},{title:"Event Sourcing & CQRS",items:[{text:"Events as truth, event store, snapshots",tag:"advanced"},{text:"CQRS: separate read/write models",tag:"advanced"}]},{title:"🔨 Event-Driven Builds",items:[{text:"Transaction events, notification consumer, fraud consumer",tag:"advanced"},{text:"Outbox pattern implementation",tag:"advanced"}]}]},{id:"phase11",phase:"Phase 11",title:"Microservices & Spring Cloud",level:"production",sections:[{title:"Microservices Fundamentals",items:[{text:"Monolith → Modular → Microservices evolution",tag:"advanced"},{text:"Domain decomposition, DB per service",tag:"advanced"}]},{title:"Spring Cloud Ecosystem",items:[{text:"Gateway, Eureka, Config Server",tag:"advanced"},{text:"Resilience4j: circuit breaker, retry, bulkhead",tag:"advanced"},{text:"Micrometer Tracing + Zipkin, OpenFeign",tag:"advanced"}]},{title:"🔨 Convert to Microservices",items:[{text:"account-service, transaction-service, ledger-service",tag:"production"},{text:"rule-service, notification-service, fraud-service",tag:"production"},{text:"auth-service, gateway-service, config-service",tag:"production"}]},{title:"Saga & Data Management",items:[{text:"Saga (orchestration), Outbox with Kafka",tag:"production"},{text:"API composition, distributed caching",tag:"production"}]}]},{id:"phase12",phase:"Phase 12",title:"Observability & Performance",level:"production",sections:[{title:"Logging & Metrics",items:[{text:"SLF4J, structured JSON logging, MDC, ELK",tag:"intermediate"},{text:"Micrometer, Prometheus, Grafana dashboards",tag:"advanced"},{text:"SLA / SLO / SLI definitions",tag:"advanced"}]},{title:"Tracing & Health",items:[{text:"OpenTelemetry, Zipkin, Spring Actuator",tag:"advanced"},{text:"Liveness vs readiness probes, graceful shutdown",tag:"intermediate"}]},{title:"🔨 Performance Build",items:[{text:"JVM tuning, connection pool optimization, load testing (k6)",tag:"production"},{text:"🔨 Full observability stack for financial system",tag:"production"}]}]},{id:"phase13",phase:"Phase 13",title:"CI/CD, Docker, K8s, Cloud",level:"advanced",sections:[{title:"Docker",items:[{text:"Dockerfile, multi-stage builds, Docker Compose",tag:"intermediate"},{text:"Networking, volumes, distroless images",tag:"intermediate"},{text:"🔨 Dockerize all microservices",tag:"intermediate"}]},{title:"CI/CD",items:[{text:"GitHub Actions, SonarQube, Blue/Green, Canary",tag:"intermediate"},{text:"🔨 Full CI/CD pipeline",tag:"intermediate"}]},{title:"Kubernetes",items:[{text:"Pods, Deployments, Services, ConfigMap, Secrets, Ingress",tag:"advanced"},{text:"HPA, Helm, Kustomize",tag:"advanced"},{text:"🔨 Deploy financial system to K8s",tag:"advanced"}]},{title:"Cloud (AWS)",items:[{text:"EKS, RDS, ElastiCache, MSK, S3, CloudWatch, IAM",tag:"advanced"}]}]},{id:"phase14",phase:"Phase 14",title:"Monetization & Billing",level:"production",sections:[{title:"Fee Calculation & Billing",items:[{text:"Interchange, processing, late payment, foreign txn fees",tag:"production"},{text:"Billing cycle, statement generation, interest accrual",tag:"production"}]},{title:"Rewards & Payments",items:[{text:"Points, cashback tiers, redemption, expiry",tag:"production"},{text:"Authorization → Capture → Settlement, refunds, chargebacks",tag:"production"}]},{title:"Compliance",items:[{text:"PCI-DSS, encryption at rest/transit, audit logging",tag:"production"},{text:"Data retention, KYC basics",tag:"production"}]}]},{id:"capstone",phase:"Capstone",title:"Financial-Grade Backend (AmEx-Style)",level:"production",desc:"The final boss. Build a complete production-grade financial backend with 12 microservices, event-driven architecture, distributed transactions, real-time fraud detection, and full observability. This is your portfolio piece that proves you can build at scale.",sections:[{title:"Services to Build",items:[{text:"gateway-service, auth-service, account-service",tag:"production"},{text:"transaction-service, ledger-service, payment-service",tag:"production"},{text:"rule-service, fraud-service, notification-service",tag:"production"},{text:"billing-service, rewards-service, config-service",tag:"production"}]},{title:"Infrastructure",items:[{text:"PostgreSQL (per-service), Redis, Kafka",tag:"production"},{text:"ELK Stack, Prometheus + Grafana, Zipkin",tag:"production"},{text:"Docker Compose / Kubernetes deployment",tag:"production"}]},{title:"Flows to Implement",items:[{text:"User registration, KYC, account creation",tag:"production"},{text:"Transaction authorization, capture, settlement",tag:"production"},{text:"Fee posting, fraud pipeline, statement generation",tag:"production"},{text:"Bill payment, rewards, dispute resolution",tag:"production"},{text:"Real-time notification delivery",tag:"production"}]},{title:"Quality Requirements",items:[{text:"80%+ test coverage, full CI/CD pipeline",tag:"production"},{text:"OpenAPI docs, load tested (k6/Gatling)",tag:"production"},{text:"HLD + LLD design docs, architecture README",tag:"production"}]}]}];

// ═══════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════
const mkId = (pid, si, ii) => `${pid}__s${si}__i${ii}`;
const LC = {
  foundation: { bg: "rgba(56,189,248,0.1)", t: "#38bdf8" },
  intermediate: { bg: "rgba(251,191,36,0.1)", t: "#fbbf24" },
  advanced: { bg: "rgba(167,139,250,0.1)", t: "#a78bfa" },
  production: { bg: "rgba(52,211,153,0.1)", t: "#34d399" },
};
function cnt(ck, p) { let t=0,d=0; p.sections.forEach((s,si)=>s.items.forEach((_,ii)=>{t++;if(ck[mkId(p.id,si,ii)])d++;})); return[d,t]; }
function cntAll(ck) { let t=0,d=0; ROADMAP.forEach(p=>{const[dd,tt]=cnt(ck,p);d+=dd;t+=tt;}); return[d,t]; }

// ═══════════════════════════════════════
// LOGIN SCREEN
// ═══════════════════════════════════════
function LoginScreen({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!user.trim() || !pass.trim()) { setErr("Enter username and password"); return; }
    setLoading(true); setErr("");
    try {
      const res = await api("/login", { method: "POST", body: JSON.stringify({ username: user.trim(), password: pass }) });
      if (res.success) { onLogin(res.username, res.displayName); }
      else { setErr(res.error || "Login failed"); }
    } catch (e) { setErr("Cannot reach server"); }
    setLoading(false);
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#080c14", fontFamily:"'Segoe UI',system-ui,sans-serif" }}>
      <div style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:16, padding:"48px 40px", maxWidth:400, width:"90%", textAlign:"center" }}>
        <div style={{ width:56, height:56, borderRadius:14, margin:"0 auto 20px", background:"linear-gradient(135deg,#38bdf8,#a78bfa)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, fontWeight:800, color:"#080c14" }}>BE</div>
        <h1 style={{ color:"#e2e8f0", fontSize:20, fontWeight:700, marginBottom:6 }}>Backend Roadmap</h1>
        <p style={{ color:"#64748b", fontSize:13, marginBottom:28 }}>Login to track your progress</p>

        <input value={user} onChange={e=>setUser(e.target.value)} placeholder="Username"
          onKeyDown={e=>e.key==="Enter"&&submit()}
          style={{ width:"100%", padding:"11px 14px", marginBottom:10, borderRadius:8, border:"1px solid #2d3a4d", background:"#0a0e17", color:"#e2e8f0", fontSize:14, outline:"none" }} />
        <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password" type="password"
          onKeyDown={e=>e.key==="Enter"&&submit()}
          style={{ width:"100%", padding:"11px 14px", marginBottom:16, borderRadius:8, border:"1px solid #2d3a4d", background:"#0a0e17", color:"#e2e8f0", fontSize:14, outline:"none" }} />

        {err && <p style={{ color:"#fb7185", fontSize:12, marginBottom:12 }}>{err}</p>}

        <button onClick={submit} disabled={loading} style={{
          width:"100%", padding:"11px", borderRadius:8, border:"none", cursor:"pointer",
          background:"linear-gradient(135deg,#38bdf8,#a78bfa)", color:"#080c14",
          fontSize:14, fontWeight:700, opacity:loading?0.6:1, transition:"opacity 0.2s",
        }}>{loading ? "Logging in..." : "Login"}</button>

        <p style={{ color:"#334155", fontSize:10, marginTop:20 }}>Contact admin to get your credentials</p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// TOAST
// ═══════════════════════════════════════
function Toast({ msg }) {
  if (!msg) return null;
  return <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, padding:"10px 18px", background:"#111827", border:"1px solid #2d3a4d", borderRadius:8, color:"#34d399", fontSize:12, fontFamily:"monospace", fontWeight:600, boxShadow:"0 8px 32px rgba(0,0,0,0.4)", animation:"fadeIn .3s" }}>{msg}</div>;
}

// ═══════════════════════════════════════
// CHECK ITEM
// ═══════════════════════════════════════
function CheckItem({ id, text, tag, checked, onToggle }) {
  const c = LC[tag] || LC.foundation;
  return (
    <div style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"5px 0 5px 18px" }}>
      <input type="checkbox" checked={checked} onChange={()=>onToggle(id)}
        style={{ accentColor:"#38bdf8", width:15, height:15, marginTop:4, cursor:"pointer", flexShrink:0 }} />
      <span onClick={()=>onToggle(id)} style={{
        fontSize:13, cursor:"pointer", flex:1, lineHeight:1.55,
        color:checked?"#475569":"#94a3b8", textDecoration:checked?"line-through":"none",
      }}>{text}</span>
      <span style={{ fontSize:9, padding:"2px 7px", borderRadius:3, fontWeight:700, flexShrink:0, marginTop:4, textTransform:"uppercase", letterSpacing:.4, background:c.bg, color:c.t, fontFamily:"monospace" }}>{tag}</span>
    </div>
  );
}

// ═══════════════════════════════════════
// SECTION (collapsible sub-topic)
// ═══════════════════════════════════════
function Section({ pid, si, section, ck, onToggle }) {
  const [open, setOpen] = useState(false);
  let d=0; const t=section.items.length;
  section.items.forEach((_,ii)=>{ if(ck[mkId(pid,si,ii)])d++; });

  return (
    <div style={{ borderBottom:"1px solid #1e293b" }}>
      <div onClick={()=>setOpen(!open)} style={{ display:"flex", alignItems:"center", gap:10, padding:"11px 20px 11px 42px", cursor:"pointer", userSelect:"none" }}
        onMouseOver={e=>e.currentTarget.style.background="rgba(255,255,255,0.02)"}
        onMouseOut={e=>e.currentTarget.style.background="transparent"}>
        <span style={{ fontSize:10, color:"#64748b", transform:open?"rotate(90deg)":"rotate(0)", transition:"transform .2s", width:14 }}>▶</span>
        <span style={{ flex:1, fontSize:13, fontWeight:600, color:"#94a3b8" }}>{section.title}</span>
        <span style={{ fontFamily:"monospace", fontSize:10, color:d===t&&t>0?"#34d399":"#64748b" }}>{d}/{t}</span>
      </div>
      {open && (
        <div style={{ padding:"0 20px 10px 42px" }}>
          {section.desc && <p style={{ fontSize:12, color:"#64748b", lineHeight:1.6, marginBottom:10, padding:"8px 12px", background:"rgba(56,189,248,0.04)", borderLeft:"2px solid #1e293b", borderRadius:"0 6px 6px 0" }}>{section.desc}</p>}
          {section.items.map((item,ii)=>{
            const id=mkId(pid,si,ii);
            return <CheckItem key={id} id={id} text={item.text} tag={item.tag} checked={!!ck[id]} onToggle={onToggle}/>;
          })}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════
// PHASE CARD
// ═══════════════════════════════════════
function PhaseCard({ phase, ck, onToggle, fo }) {
  const [open, setOpen] = useState(false);
  const [d,t] = cnt(ck, phase);
  const pct = t ? Math.round((d/t)*100) : 0;
  const c = LC[phase.level];
  useEffect(()=>{ if(fo!==undefined) setOpen(fo); },[fo]);

  return (
    <div style={{ marginBottom:14, border:"1px solid #1e293b", borderRadius:10, background:"#111827", overflow:"hidden" }}>
      <div onClick={()=>setOpen(!open)} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 18px", cursor:"pointer", userSelect:"none" }}
        onMouseOver={e=>e.currentTarget.style.background="#1a2332"} onMouseOut={e=>e.currentTarget.style.background="transparent"}>
        <span style={{ fontSize:11, color:"#64748b", transform:open?"rotate(90deg)":"rotate(0)", transition:"transform .25s", width:18, textAlign:"center" }}>▶</span>
        <span style={{ fontFamily:"monospace", fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:5, textTransform:"uppercase", letterSpacing:.5, background:c.bg, color:c.t }}>
          {phase.phase}
        </span>
        <span style={{ flex:1, fontSize:14, fontWeight:600, color:"#e2e8f0" }}>{phase.title}</span>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:72, height:4, background:"#1e293b", borderRadius:2, overflow:"hidden" }}>
            <div style={{ height:"100%", borderRadius:2, width:`${pct}%`, background:pct===100?"#34d399":"#38bdf8", transition:"width .4s" }}/>
          </div>
          <span style={{ fontFamily:"monospace", fontSize:11, color:pct===100?"#34d399":"#64748b", minWidth:32, textAlign:"right" }}>{pct}%</span>
        </div>
      </div>
      {open && (
        <div style={{ borderTop:"1px solid #1e293b" }}>
          {phase.desc && <p style={{ padding:"12px 20px", fontSize:12, color:"#64748b", lineHeight:1.6, borderBottom:"1px solid #1e293b", background:"rgba(56,189,248,0.03)" }}>{phase.desc}</p>}
          {phase.sections.map((sec,si)=>(
            <Section key={si} pid={phase.id} si={si} section={sec} ck={ck} onToggle={onToggle}/>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════
export default function App() {
  const [user, setUser] = useState(null);      // { username, displayName }
  const [ck, setCk] = useState({});             // checked items
  const [toast, setToast] = useState("");
  const [lastSync, setLastSync] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [fo, setFo] = useState(undefined);      // forceOpen
  const dirtyRef = useRef(false);
  const timerRef = useRef(null);
  const ckRef = useRef(ck);
  ckRef.current = ck;

  const flash = useCallback((m)=>{ setToast(m); setTimeout(()=>setToast(""),2800); },[]);

  // ── Load progress from server after login ──
  const handleLogin = useCallback(async (username, displayName) => {
    try {
      const data = await api(`/progress/${username}`);
      setCk(data.progress || {});
      setUser({ username, displayName });
      if (data.lastSaved) setLastSync(new Date(data.lastSaved));
    } catch {
      setUser({ username, displayName });
      setCk({});
    }
  }, []);

  // ── Sync to server (POST current progress) ──
  const syncToServer = useCallback(async () => {
    if (!user || !dirtyRef.current) return;
    setSyncing(true);
    try {
      const res = await api(`/progress/${user.username}`, {
        method: "POST",
        body: JSON.stringify({ progress: ckRef.current }),
      });
      if (res.success) {
        dirtyRef.current = false;
        setLastSync(new Date(res.lastSaved));
      }
    } catch (e) { console.warn("Sync failed:", e); }
    setSyncing(false);
  }, [user]);

  // ── Auto-sync timer: every 5 seconds ──
  useEffect(() => {
    if (!user) return;
    timerRef.current = setInterval(syncToServer, 5000);
    return () => clearInterval(timerRef.current);
  }, [user, syncToServer]);

  // ── Toggle checkbox ──
  const toggle = useCallback((id) => {
    setCk(prev => {
      const next = { ...prev };
      if (next[id]) delete next[id]; else next[id] = true;
      dirtyRef.current = true;
      return next;
    });
  }, []);

  // ── Export ──
  const doExport = () => {
    const [d,t] = cntAll(ck);
    const data = { version:1, username:user.username, displayName:user.displayName, exportDate:new Date().toISOString(), stats:{total:t,done:d,percent:t?Math.round(d/t*100):0}, progress:ck };
    const blob = new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${user.username}_progress_${new Date().toISOString().slice(0,10)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
    flash("✓ Exported");
  };

  // ── Import (from file, into current user, then sync) ──
  const doImport = async (e) => {
    const f = e.target.files[0]; if(!f)return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!data.progress) { flash("✗ Invalid file — no progress data"); return; }
        // Send to server for current user
        const res = await api(`/import/${user.username}`, { method:"POST", body:JSON.stringify(data) });
        if (res.success) {
          setCk(data.progress);
          dirtyRef.current = false;
          setLastSync(new Date(res.lastSaved));
          flash(`✓ Imported ${data.username ? "from "+data.username : ""} — saved to server`);
        }
      } catch { flash("✗ Could not parse file"); }
    };
    reader.readAsText(f);
    e.target.value = "";
  };

  // ── Reset ──
  const doReset = async () => {
    if (!confirm("Reset ALL progress? This cannot be undone!")) return;
    try {
      await api(`/progress/${user.username}`, { method:"DELETE" });
      setCk({});
      dirtyRef.current = false;
      setLastSync(new Date());
      flash("Progress reset");
    } catch { flash("Reset failed"); }
  };

  // ── Logout ──
  const logout = async () => {
    await syncToServer(); // final sync
    setUser(null); setCk({});
  };

  // ── Computed ──
  const [done,total] = useMemo(()=>cntAll(ck),[ck]);
  const pct = total ? Math.round((done/total)*100) : 0;

  // ═══ LOGIN SCREEN ═══
  if (!user) return <LoginScreen onLogin={handleLogin} />;

  // ═══ MAIN ═══
  return (
    <div style={{ minHeight:"100vh", background:"#080c14", fontFamily:"'Segoe UI',system-ui,sans-serif", color:"#e2e8f0" }}>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}} ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-track{background:#080c14} ::-webkit-scrollbar-thumb{background:#2d3a4d;border-radius:3px} input[type="checkbox"]{cursor:pointer}`}</style>

      {/* HEADER */}
      <div style={{ position:"sticky", top:0, zIndex:100, background:"rgba(8,12,20,0.88)", backdropFilter:"blur(16px)", borderBottom:"1px solid #1e293b", padding:"10px 0" }}>
        <div style={{ maxWidth:920, margin:"0 auto", padding:"0 20px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:32, height:32, borderRadius:7, background:"linear-gradient(135deg,#38bdf8,#a78bfa)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#080c14" }}>BE</div>
            <span style={{ fontSize:14, fontWeight:700 }}>Backend <span style={{color:"#38bdf8"}}>Roadmap</span></span>
          </div>
          <div style={{ display:"flex", gap:6, alignItems:"center", flexWrap:"wrap" }}>
            {/* Sync status */}
            <div style={{ display:"flex", alignItems:"center", gap:6, padding:"4px 10px", border:"1px solid #1e293b", borderRadius:6, fontSize:10, fontFamily:"monospace", color:"#64748b", background:"#0a0e17" }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:syncing?"#fbbf24":"#34d399", boxShadow:syncing?"0 0 6px #fbbf24":"0 0 4px #34d399", animation:syncing?"pulse .5s infinite":"none" }}/>
              <span>{syncing?"Syncing...":lastSync?`Synced ${lastSync.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"})}`:"Ready"}</span>
            </div>
            {/* User badge */}
            <div style={{ padding:"4px 10px", border:"1px solid #2d3a4d", borderRadius:6, fontSize:10, fontFamily:"monospace", color:"#94a3b8", background:"#0a0e17" }}>
              👤 {user.displayName}
            </div>
            <Btn onClick={doExport}>↓ Export</Btn>
            <label style={{...btnS(), display:"inline-block", cursor:"pointer"}}> ↑ Import
              <input type="file" accept=".json" onChange={doImport} style={{display:"none"}}/>
            </label>
            <Btn onClick={doReset} danger>Reset</Btn>
            <Btn onClick={logout}>Logout</Btn>
          </div>
        </div>
      </div>

      {/* GLOBAL PROGRESS */}
      <div style={{ maxWidth:920, margin:"18px auto 0", padding:"0 20px" }}>
        <div style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:10, padding:"20px 22px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:10, flexWrap:"wrap", gap:8 }}>
            <span style={{ fontFamily:"monospace", fontSize:28, fontWeight:700, background:"linear-gradient(135deg,#38bdf8,#34d399)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{pct}%</span>
            <span style={{ fontFamily:"monospace", fontSize:12, color:"#64748b" }}>{done} / {total} completed</span>
          </div>
          <div style={{ height:6, background:"#1e293b", borderRadius:3, overflow:"hidden" }}>
            <div style={{ height:"100%", borderRadius:3, width:`${pct}%`, background:"linear-gradient(90deg,#38bdf8,#34d399)", transition:"width .5s" }}/>
          </div>
          {/* Phase pills */}
          <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginTop:12 }}>
            {ROADMAP.map(p=>{
              const[d,t]=cnt(ck,p); const pp=t?Math.round(d/t*100):0;
              return <span key={p.id} onClick={()=>document.getElementById("p-"+p.id)?.scrollIntoView({behavior:"smooth"})}
                style={{ fontFamily:"monospace", fontSize:9, padding:"3px 8px", borderRadius:20, cursor:"pointer",
                  border:pp===100?"1px solid #38bdf8":"1px solid #2d3a4d", background:pp===100?"#38bdf8":"transparent",
                  color:pp===100?"#080c14":"#64748b", transition:"all .2s" }}>{p.phase} {pp}%</span>;
            })}
          </div>
        </div>
      </div>

      {/* CONTROLS */}
      <div style={{ maxWidth:920, margin:"10px auto 0", padding:"0 20px", display:"flex", gap:6 }}>
        <Btn onClick={()=>setFo(true)}>Expand All</Btn>
        <Btn onClick={()=>setFo(false)}>Collapse All</Btn>
      </div>

      {/* PHASES */}
      <div style={{ maxWidth:920, margin:"14px auto 80px", padding:"0 20px" }}>
        {ROADMAP.map(p=>(
          <div key={p.id} id={"p-"+p.id}>
            <PhaseCard phase={p} ck={ck} onToggle={toggle} fo={fo}/>
          </div>
        ))}
      </div>

      <div style={{ textAlign:"center", padding:"28px 20px", borderTop:"1px solid #1e293b", fontSize:11, color:"#334155" }}>
        progress.shivansh.in — Zero → Production Financial Backend
      </div>
      <Toast msg={toast}/>
    </div>
  );
}

// ═══════════════════════════════════════
function btnS(primary,danger) {
  return { fontFamily:"monospace", fontSize:10, fontWeight:700, padding:"5px 11px", borderRadius:6, cursor:"pointer", textTransform:"uppercase", letterSpacing:.5, whiteSpace:"nowrap", transition:"all .15s", border:danger?"1px solid #fb7185":primary?"1px solid #38bdf8":"1px solid #2d3a4d", background:primary?"#38bdf8":"#111827", color:danger?"#fb7185":primary?"#080c14":"#94a3b8" };
}
function Btn({children,onClick,primary,danger}) { return <button onClick={onClick} style={btnS(primary,danger)}>{children}</button>; }
