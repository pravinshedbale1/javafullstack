import { useState, useEffect, useCallback } from "react";

const MONTHS = [
  {
    id: 1,
    month: "April",
    label: "Apr 2026",
    phase: "Java Deep Dive + DSA Foundations",
    icon: "☕",
    color: "#FF8C00",
    weeks: [
      {
        title: "Week 1 — JVM & Memory Model",
        items: [
          { topic: "JVM Architecture", detail: "ClassLoader subsystem, Runtime Data Areas (Heap, Stack, Method Area, PC Register), Execution Engine. Understand how your .java becomes running code.", type: "java" },
          { topic: "Memory Model", detail: "Stack vs Heap allocation, String Pool internals, how objects are laid out in memory. Run VisualVM on your own Spring Boot app.", type: "java" },
          { topic: "DSA: Arrays & Hashing", detail: "Two pointers, sliding window basics, HashMap internals (bucket, rehashing, load factor). Solve 10-12 medium problems.", type: "dsa" },
        ]
      },
      {
        title: "Week 2 — Garbage Collection & Concurrency",
        items: [
          { topic: "Garbage Collection Deep Dive", detail: "GC roots, mark-sweep-compact, G1GC vs ZGC. Tune GC flags on a real app. Understand GC logs — this comes up in production debugging.", type: "java" },
          { topic: "Java Concurrency — Part 1", detail: "Thread lifecycle, synchronized, volatile, happens-before. Build a producer-consumer from scratch without using concurrent utils.", type: "java" },
          { topic: "DSA: Strings & Matrices", detail: "String manipulation patterns, matrix traversal (spiral, diagonal). Solve 8-10 problems.", type: "dsa" },
        ]
      },
      {
        title: "Week 3 — Concurrency Mastery & Collections",
        items: [
          { topic: "Java Concurrency — Part 2", detail: "ExecutorService, CompletableFuture, Fork/Join, ThreadLocal, ReentrantLock vs synchronized. Build a mini thread pool.", type: "java" },
          { topic: "Collections Internals", detail: "How ArrayList grows, HashMap's treeification at 8, LinkedHashMap ordering, ConcurrentHashMap segments, TreeMap's Red-Black tree.", type: "java" },
          { topic: "DSA: Stacks & Queues", detail: "Monotonic stack, queue using stacks, next greater element patterns. Solve 8-10 problems.", type: "dsa" },
        ]
      },
      {
        title: "Week 4 — Generics, Streams & Functional Java",
        items: [
          { topic: "Generics & Type Erasure", detail: "Bounded types, wildcards (PECS principle), type erasure implications, bridge methods. Understand why you can't do new T().", type: "java" },
          { topic: "Streams & Functional Programming", detail: "Lazy evaluation, intermediate vs terminal ops, custom Collector, parallel streams pitfalls. Refactor imperative code to streams.", type: "java" },
          { topic: "DSA: Linked Lists", detail: "Reversal, cycle detection (Floyd's), merge patterns, LRU Cache implementation. Solve 8-10 problems.", type: "dsa" },
        ]
      }
    ]
  },
  {
    id: 2,
    month: "May",
    label: "May 2026",
    phase: "Spring Boot Mastery + Docker",
    icon: "🍃",
    color: "#4CAF50",
    weeks: [
      {
        title: "Week 1 — Spring Core Internals",
        items: [
          { topic: "IoC Container Deep Dive", detail: "BeanFactory vs ApplicationContext, bean lifecycle (instantiation→populate→init→destroy), BeanPostProcessor, BeanFactoryPostProcessor. Trace a bean's entire life.", type: "spring" },
          { topic: "Dependency Injection Internals", detail: "Constructor vs Setter vs Field injection (and why field injection is bad), @Qualifier, @Primary, circular dependency resolution, proxy-based injection.", type: "spring" },
          { topic: "DSA: Binary Trees", detail: "Traversals (iterative), BST operations, LCA, diameter, path sum patterns. Solve 10 problems.", type: "dsa" },
        ]
      },
      {
        title: "Week 2 — Auto-Configuration & AOP",
        items: [
          { topic: "Auto-Configuration Mechanism", detail: "How @SpringBootApplication works, @Conditional annotations, spring.factories / AutoConfiguration.imports, writing your own starter.", type: "spring" },
          { topic: "AOP Deep Dive", detail: "Proxy mechanism (JDK dynamic proxy vs CGLIB), pointcut expressions, @Around vs @Before vs @After, real use cases: logging, transactions, caching.", type: "spring" },
          { topic: "Docker Fundamentals", detail: "Images, containers, Dockerfile best practices (multi-stage builds), layers & caching. Dockerize your Spring Boot app.", type: "docker" },
        ]
      },
      {
        title: "Week 3 — Data Layer Mastery",
        items: [
          { topic: "JPA & Hibernate Internals", detail: "Entity lifecycle (transient→managed→detached→removed), persistence context, first & second level cache, N+1 problem, batch fetching, @EntityGraph.", type: "spring" },
          { topic: "Transaction Management", detail: "@Transactional propagation levels, isolation levels, read-only optimization, programmatic transactions, distributed transaction patterns.", type: "spring" },
          { topic: "Docker Compose & Networking", detail: "Multi-container setup (app + DB + Redis), volumes, networking modes, health checks. Build a full docker-compose for your stack.", type: "docker" },
        ]
      },
      {
        title: "Week 4 — Security & Production Spring Boot",
        items: [
          { topic: "Spring Security Architecture", detail: "Filter chain, SecurityContext, authentication flow, JWT implementation from scratch, OAuth2 resource server, method-level security.", type: "spring" },
          { topic: "Production Readiness", detail: "Actuator endpoints, custom health indicators, Micrometer metrics, structured logging with MDC, externalized configuration, profiles.", type: "spring" },
          { topic: "DSA: Heaps & Priority Queues", detail: "Min/Max heap internals, top-K patterns, merge K sorted lists, median finder. Solve 8 problems.", type: "dsa" },
        ]
      }
    ]
  },
  {
    id: 3,
    month: "June",
    label: "Jun 2026",
    phase: "System Design + Unit Testing",
    icon: "🏗️",
    color: "#2196F3",
    weeks: [
      {
        title: "Week 1 — System Design Building Blocks",
        items: [
          { topic: "Fundamentals", detail: "CAP theorem, load balancing (L4 vs L7), caching strategies (write-through, write-behind, cache-aside), CDN, DNS. Build mental models, not memorized answers.", type: "sd" },
          { topic: "Database Design", detail: "SQL vs NoSQL decision framework, sharding strategies, replication (leader-follower, multi-leader), indexing internals (B-tree, LSM), connection pooling.", type: "sd" },
          { topic: "JUnit 5 Fundamentals", detail: "Test lifecycle, assertions, parameterized tests, nested tests, @DisplayName conventions. Write tests for your existing code at Oracle.", type: "testing" },
        ]
      },
      {
        title: "Week 2 — Messaging & Async Patterns",
        items: [
          { topic: "Kafka Deep Dive", detail: "Partitions, consumer groups, offset management, exactly-once semantics, compaction. This is YOUR differentiator — go deep.", type: "sd" },
          { topic: "Async Communication Patterns", detail: "Event-driven architecture, CQRS, Event Sourcing, saga pattern, dead letter queues, retry strategies with exponential backoff.", type: "sd" },
          { topic: "Mockito & Integration Testing", detail: "Mocking, stubbing, argument captors, verify patterns, @MockBean vs @Mock, Testcontainers for integration tests with real DB/Kafka.", type: "testing" },
        ]
      },
      {
        title: "Week 3 — Design Case Studies",
        items: [
          { topic: "Design: URL Shortener + Rate Limiter", detail: "Start simple, layer in scale. Practice estimation, trade-off discussion, and evolving a design. Focus on WHY you pick each component.", type: "sd" },
          { topic: "Design: Notification System", detail: "Multi-channel delivery, priority queues, templating, rate limiting per user, delivery guarantees. Very relevant to real backend work.", type: "sd" },
          { topic: "TDD & Testing Strategy", detail: "Red-Green-Refactor cycle, testing pyramid (unit > integration > e2e), what NOT to test, code coverage traps. Practice TDD on a small feature.", type: "testing" },
        ]
      },
      {
        title: "Week 4 — Advanced Patterns + DSA Catch-up",
        items: [
          { topic: "Design: Payment System + E-commerce", detail: "Idempotency, distributed transactions, order state machine, inventory reservation patterns. Real-world backend complexity.", type: "sd" },
          { topic: "Microservices Patterns", detail: "Service discovery, circuit breaker (Resilience4j), API gateway, distributed tracing, config management. When monolith vs microservices.", type: "sd" },
          { topic: "DSA: Graphs", detail: "BFS, DFS, topological sort, Dijkstra's, detect cycle, connected components. Solve 10 problems.", type: "dsa" },
        ]
      }
    ]
  },
  {
    id: 4,
    month: "July",
    label: "Jul 2026",
    phase: "JavaScript + React Deep Dive",
    icon: "⚛️",
    color: "#E040FB",
    weeks: [
      {
        title: "Week 1 — JavaScript Engine & Core",
        items: [
          { topic: "JS Engine & Event Loop", detail: "V8 internals (parsing, ignition, turbofan), call stack, memory heap, event loop, microtask vs macrotask queue. Understand WHY async works the way it does.", type: "js" },
          { topic: "Closures, Scope & Hoisting", detail: "Lexical scope, closure use cases (data privacy, partial application, memoization), temporal dead zone, var vs let vs const at engine level.", type: "js" },
          { topic: "DSA: Binary Search Variations", detail: "Search in rotated array, find peak, capacity-to-ship, aggressive cows pattern. Solve 8 problems.", type: "dsa" },
        ]
      },
      {
        title: "Week 2 — Async JS & Prototypes",
        items: [
          { topic: "Promises & Async/Await", detail: "Promise chaining, Promise.all/allSettled/race, error handling patterns, async generators, implement Promise.all from scratch.", type: "js" },
          { topic: "Prototypes & this Keyword", detail: "Prototype chain, Object.create, constructor functions, class sugar, this binding rules (default, implicit, explicit, new), arrow function behavior.", type: "js" },
          { topic: "ES6+ Patterns", detail: "Destructuring, spread/rest, Map/Set/WeakMap, Symbol, Proxy/Reflect, iterators & generators. Know these cold.", type: "js" },
        ]
      },
      {
        title: "Week 3 — React Internals & Hooks",
        items: [
          { topic: "Reconciliation & Fiber", detail: "Virtual DOM diffing, Fiber architecture, rendering phases (render vs commit), concurrent features. Understand WHY React re-renders.", type: "react" },
          { topic: "Hooks Deep Dive", detail: "useState/useEffect internals (linked list), useCallback/useMemo (when they actually help), useRef beyond DOM, custom hooks patterns.", type: "react" },
          { topic: "State Management", detail: "Context API pitfalls, useReducer for complex state, when to use Redux vs Zustand vs Context. Build a mini state manager.", type: "react" },
        ]
      },
      {
        title: "Week 4 — React Patterns & Performance",
        items: [
          { topic: "Advanced Patterns", detail: "Compound components, render props, HOC vs hooks, controlled vs uncontrolled, error boundaries, suspense for data fetching.", type: "react" },
          { topic: "Performance Optimization", detail: "React.memo, code splitting (lazy/Suspense), virtualization for long lists, profiler usage, avoiding unnecessary renders. Measure before optimizing.", type: "react" },
          { topic: "DSA: Dynamic Programming", detail: "Top-down vs bottom-up, common patterns (knapsack, LCS, LIS, coin change, grid paths). Solve 10 problems — understand the thinking, not just the code.", type: "dsa" },
        ]
      }
    ]
  },
  {
    id: 5,
    month: "August",
    label: "Aug 2026",
    phase: "Full-Stack Project + Integration",
    icon: "🔥",
    color: "#FF5722",
    weeks: [
      {
        title: "Week 1 — Project Backend",
        items: [
          { topic: "Build: Real-Time Order System", detail: "Spring Boot backend with REST + WebSocket, Kafka for order events, PostgreSQL, Redis caching, Docker Compose. This one project proves ALL your backend skills.", type: "project" },
          { topic: "Production Backend Patterns", detail: "Pagination, filtering, sorting, rate limiting, idempotent APIs, proper error handling with ProblemDetail, API versioning.", type: "project" },
          { topic: "DSA: Greedy & Intervals", detail: "Activity selection, merge intervals, meeting rooms, jump game patterns. Solve 8 problems.", type: "dsa" },
        ]
      },
      {
        title: "Week 2 — Testing & DevOps Layer",
        items: [
          { topic: "Comprehensive Test Suite", detail: "Unit tests (JUnit + Mockito), integration tests (Testcontainers), API tests (MockMvc), test coverage report. Practice TDD on new features.", type: "project" },
          { topic: "CI/CD & Docker", detail: "GitHub Actions pipeline, multi-stage Docker build, environment-specific configs, health check endpoints, graceful shutdown.", type: "project" },
          { topic: "System Design Review", detail: "Revisit all designs from June. Can you design your project's architecture on a whiteboard in 30 min? Practice talking through trade-offs out loud.", type: "sd" },
        ]
      },
      {
        title: "Week 3 — React Frontend",
        items: [
          { topic: "Frontend Dashboard", detail: "React dashboard with real-time order updates (WebSocket), charts, filters, responsive design. Use everything from July's React learning.", type: "project" },
          { topic: "Frontend Testing", detail: "React Testing Library, testing user interactions, mocking API calls, snapshot testing. Test your components properly.", type: "project" },
          { topic: "DSA: Tries & Advanced Trees", detail: "Trie implementation, autocomplete, word search, segment trees basics. Solve 6-8 problems.", type: "dsa" },
        ]
      },
      {
        title: "Week 4 — Polish & Advanced SD",
        items: [
          { topic: "Project Polish", detail: "Add monitoring (Actuator + Micrometer), structured logging, Swagger/OpenAPI docs, README with architecture diagram. Make it portfolio-ready.", type: "project" },
          { topic: "Advanced System Design", detail: "Design: Chat system, Search Autocomplete, Distributed Task Scheduler. Focus on consistency vs availability trade-offs.", type: "sd" },
          { topic: "DSA Weak Area Revision", detail: "Identify your weakest 3 DSA topics. Solve 5 new problems in each. Fill the gaps.", type: "dsa" },
        ]
      }
    ]
  },
  {
    id: 6,
    month: "September",
    label: "Sep 2026",
    phase: "Interview Ready — Revise & Mock",
    icon: "🎯",
    color: "#FFD700",
    weeks: [
      {
        title: "Week 1 — Java & Spring Boot Revision",
        items: [
          { topic: "Java Rapid Revision", detail: "Review all April notes. Explain JVM, GC, concurrency, collections to a wall/camera in 5 min each. If you stumble, revisit that topic.", type: "revision" },
          { topic: "Spring Boot Rapid Revision", detail: "Review May notes. Can you explain auto-config, bean lifecycle, transaction propagation, security filter chain without looking? Practice.", type: "revision" },
          { topic: "DSA: Timed Practice", detail: "Solve 2 medium problems in 40 minutes. Simulate interview pressure. Do this daily.", type: "dsa" },
        ]
      },
      {
        title: "Week 2 — Frontend & SD Revision",
        items: [
          { topic: "JS & React Revision", detail: "Review July notes. Explain event loop, closures, React fiber, hooks internals out loud. Code a small component from scratch without docs.", type: "revision" },
          { topic: "System Design Mocks", detail: "Pick a random design problem. 35 min. Draw on paper, talk out loud, cover requirements→estimation→design→trade-offs→deep dive.", type: "revision" },
          { topic: "Docker & Testing Revision", detail: "Review Dockerfile best practices, docker-compose patterns, testing pyramid, TDD cycle. Quick and focused.", type: "revision" },
        ]
      },
      {
        title: "Week 3 — Mock Interviews",
        items: [
          { topic: "Mock — DSA Round", detail: "Do 3-4 full mock interviews. Use Pramp, interviewing.io, or a friend. Get feedback. Fix patterns, not individual problems.", type: "mock" },
          { topic: "Mock — System Design", detail: "Practice 2-3 full 45-min system design sessions. Focus on communication — interviewers care HOW you think, not just the final diagram.", type: "mock" },
          { topic: "Mock — Backend Deep Dive", detail: "Have someone grill you on Java internals, Spring Boot, project architecture decisions. Defend your choices with confidence.", type: "mock" },
        ]
      },
      {
        title: "Week 4 — Final Sharpening",
        items: [
          { topic: "Behavioral Preparation", detail: "STAR format: conflict resolution, technical disagreement, tight deadline, failure & learning, leading without authority. Use REAL stories from Oracle & Persistent.", type: "mock" },
          { topic: "Project Walkthrough", detail: "Practice 10-min walkthrough of your August project: architecture decisions, trade-offs, what you'd improve. This is your strongest interview weapon.", type: "mock" },
          { topic: "Confidence Calibration", detail: "Review everything you've built and learned in 6 months. You're not the same person who started in April. Walk in knowing that.", type: "revision" },
        ]
      }
    ]
  }
];

const TYPE_COLORS = {
  java: { bg: "#FF8C0015", border: "#FF8C00", label: "Java", icon: "☕" },
  dsa: { bg: "#FF525215", border: "#FF5252", label: "DSA", icon: "🧩" },
  spring: { bg: "#4CAF5015", border: "#4CAF50", label: "Spring Boot", icon: "🍃" },
  docker: { bg: "#2196F315", border: "#2196F3", label: "Docker", icon: "🐳" },
  sd: { bg: "#9C27B015", border: "#9C27B0", label: "System Design", icon: "🏗️" },
  testing: { bg: "#00968815", border: "#009688", label: "Testing", icon: "🧪" },
  js: { bg: "#FFC10715", border: "#FFC107", label: "JavaScript", icon: "⚡" },
  react: { bg: "#E040FB15", border: "#E040FB", label: "React", icon: "⚛️" },
  project: { bg: "#FF572215", border: "#FF5722", label: "Project", icon: "🔥" },
  revision: { bg: "#FFD70015", border: "#FFD700", label: "Revision", icon: "📖" },
  mock: { bg: "#FF8C0015", border: "#FF8C00", label: "Mock Interview", icon: "🎤" },
};

const DAILY_SCHEDULE = {
  weekday: { hours: "2.5–3 hrs", split: "1.5hr main topic • 1hr DSA • 0.5hr review" },
  weekend: { hours: "4–5 hrs", split: "2.5hr main topic • 1.5hr DSA/project • 1hr revision" },
};

/* ───── CSS-in-JS helper for keyframes (injected once) ───── */
function injectStyles() {
  if (document.getElementById("sp-styles")) return;
  const style = document.createElement("style");
  style.id = "sp-styles";
  style.textContent = `
    @keyframes sp-fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes sp-slideDown {
      from { opacity: 0; max-height: 0; }
      to   { opacity: 1; max-height: 1200px; }
    }
    @keyframes sp-pulse {
      0%, 100% { transform: scale(1); }
      50%      { transform: scale(1.06); }
    }
    @keyframes sp-progressFill {
      from { width: 0; }
    }
    @keyframes sp-checkPop {
      0%   { transform: scale(0.5); }
      60%  { transform: scale(1.2); }
      100% { transform: scale(1); }
    }

    .sp-root {
      font-family: 'Outfit', sans-serif;
      background: linear-gradient(160deg, #0A0E1A 0%, #0F1B3D 50%, #1B0A2E 100%);
      color: #E8E0F0;
      min-height: 100vh;
    }

    .sp-root *, .sp-root *::before, .sp-root *::after {
      box-sizing: border-box;
    }

    /* Remove default button styling for accessibility */
    .sp-root button {
      font-family: inherit;
      border: none;
      background: none;
      cursor: pointer;
      color: inherit;
    }
    .sp-root button:focus-visible {
      outline: 2px solid #FF8C00;
      outline-offset: 2px;
      border-radius: 6px;
    }

    .sp-container {
      max-width: 1320px;
      margin: 0 auto;
      padding: 32px 28px 48px;
    }

    /* ── Header ── */
    .sp-header {
      text-align: center;
      margin-bottom: 32px;
    }
    .sp-title {
      font-family: 'Sora', sans-serif;
      font-weight: 800;
      font-size: 32px;
      background: linear-gradient(135deg, #FF8C00, #FFD700);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.5px;
      margin-bottom: 6px;
    }
    .sp-subtitle {
      font-size: 14px;
      color: #8B8BA7;
    }

    /* ── Stats Row ── */
    .sp-stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
      margin-bottom: 28px;
    }
    .sp-stat-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 14px;
      padding: 18px 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      transition: border-color 0.25s, background 0.25s;
    }
    .sp-stat-card:hover {
      border-color: rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.05);
    }
    .sp-stat-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
    }
    .sp-stat-label {
      font-size: 12px;
      color: #8B8BA7;
      margin-bottom: 2px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .sp-stat-value {
      font-family: 'JetBrains Mono', monospace;
      font-size: 20px;
      font-weight: 600;
    }
    .sp-stat-sub {
      font-size: 11px;
      color: #6B6B80;
      margin-top: 1px;
    }

    /* ── Progress Bar ── */
    .sp-progress-wrap {
      margin-bottom: 28px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 14px;
      padding: 18px 24px;
    }
    .sp-progress-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }
    .sp-progress-label {
      font-size: 13px;
      font-weight: 500;
      color: #C0B8D0;
    }
    .sp-progress-count {
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      color: #FF8C00;
      font-weight: 600;
    }
    .sp-progress-track {
      width: 100%;
      height: 8px;
      background: rgba(255,255,255,0.06);
      border-radius: 6px;
      overflow: hidden;
    }
    .sp-progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #FF8C00, #FFD700);
      border-radius: 6px;
      transition: width 0.5s cubic-bezier(0.4,0,0.2,1);
      animation: sp-progressFill 0.8s ease-out;
    }

    /* ── Month Tabs ── */
    .sp-month-tabs {
      display: flex;
      gap: 6px;
      margin-bottom: 24px;
      overflow-x: auto;
      padding-bottom: 4px;
      scrollbar-width: thin;
      scrollbar-color: #ffffff15 transparent;
    }
    .sp-month-tabs::-webkit-scrollbar { height: 4px; }
    .sp-month-tabs::-webkit-scrollbar-track { background: transparent; }
    .sp-month-tabs::-webkit-scrollbar-thumb { background: #ffffff15; border-radius: 4px; }

    .sp-month-btn {
      flex: 1 0 auto;
      padding: 12px 20px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;
      transition: all 0.25s ease;
      display: flex;
      align-items: center;
      gap: 8px;
      position: relative;
      overflow: hidden;
    }
    .sp-month-btn::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 12px;
      opacity: 0;
      transition: opacity 0.25s;
    }
    .sp-month-btn:hover::before {
      opacity: 1;
      background: rgba(255,255,255,0.04);
    }
    .sp-month-btn .sp-month-icon {
      font-size: 16px;
    }
    .sp-month-btn .sp-month-name {
      font-weight: 600;
    }

    /* ── Phase Header ── */
    .sp-phase {
      border-radius: 16px;
      padding: 20px 24px;
      margin-bottom: 24px;
      position: relative;
      overflow: hidden;
    }
    .sp-phase::before {
      content: '';
      position: absolute;
      top: 0; right: 0;
      width: 200px; height: 200px;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.15;
      pointer-events: none;
    }
    .sp-phase-title {
      font-family: 'Sora', sans-serif;
      font-weight: 800;
      font-size: 20px;
      margin-bottom: 6px;
      position: relative;
    }
    .sp-phase-desc {
      font-size: 13px;
      color: #8B8BA7;
      position: relative;
    }

    /* ── Weeks ── */
    .sp-weeks {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 28px;
    }
    .sp-week {
      border-radius: 14px;
      border: 1px solid rgba(255,255,255,0.06);
      background: rgba(255,255,255,0.02);
      overflow: hidden;
      transition: all 0.25s ease;
    }
    .sp-week--active {
      border-color: rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.04);
    }
    .sp-week-header {
      width: 100%;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      text-align: left;
    }
    .sp-week-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .sp-week-num {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .sp-week-title {
      font-size: 15px;
      font-weight: 600;
      color: #E8E0F0;
    }
    .sp-week-meta {
      font-size: 11px;
      color: #6B6B80;
      margin-top: 2px;
    }
    .sp-week-chevron {
      font-size: 12px;
      transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
      color: #6B6B80;
    }
    .sp-week-chevron--open {
      transform: rotate(180deg);
    }

    /* ── Items grid ── */
    .sp-items {
      padding: 0 16px 16px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 12px;
      animation: sp-fadeIn 0.3s ease-out;
    }
    .sp-item {
      padding: 16px 18px;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.25s ease;
      display: flex;
      gap: 14px;
      align-items: flex-start;
      position: relative;
      overflow: hidden;
    }
    .sp-item::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      border-radius: 0 3px 3px 0;
      transition: opacity 0.25s;
    }
    .sp-item:hover {
      transform: translateY(-1px);
    }
    .sp-item--done {
      opacity: 0.45;
    }
    .sp-item--done:hover {
      opacity: 0.6;
    }

    .sp-checkbox {
      width: 22px;
      height: 22px;
      min-width: 22px;
      border-radius: 6px;
      border-width: 2px;
      border-style: solid;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 1px;
      font-size: 12px;
      color: #fff;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }
    .sp-checkbox--checked {
      animation: sp-checkPop 0.3s ease;
    }

    .sp-item-topic {
      font-size: 14px;
      font-weight: 600;
      color: #E8E0F0;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .sp-item-topic--done {
      color: #6B6B80;
      text-decoration: line-through;
    }
    .sp-item-badge {
      font-size: 10px;
      padding: 2px 8px;
      border-radius: 5px;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 500;
      letter-spacing: 0.3px;
    }
    .sp-item-detail {
      font-size: 13px;
      color: #8B8BA7;
      line-height: 1.6;
      font-weight: 300;
    }
    .sp-item-detail--done {
      color: #4B4B60;
    }

    /* ── Resources ── */
    .sp-resources {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px;
      padding: 24px 28px;
      margin-bottom: 20px;
    }
    .sp-resources-title {
      font-family: 'Sora', sans-serif;
      font-weight: 600;
      font-size: 15px;
      color: #FF8C00;
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .sp-resources-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 10px;
    }
    .sp-resource-item {
      font-size: 13px;
      color: #8B8BA7;
      line-height: 1.6;
      padding: 10px 14px;
      background: rgba(255,255,255,0.02);
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.04);
    }
    .sp-resource-item strong {
      color: #E8E0F0;
    }

    .sp-footer {
      text-align: center;
      font-size: 12px;
      color: #4B4B60;
      font-family: 'JetBrains Mono', monospace;
      padding-top: 8px;
    }

    /* ── Responsive ── */
    @media (max-width: 768px) {
      .sp-container { padding: 20px 14px 36px; }
      .sp-title { font-size: 24px; }
      .sp-stats-row { grid-template-columns: repeat(2, 1fr); }
      .sp-items { grid-template-columns: 1fr; }
      .sp-resources-grid { grid-template-columns: 1fr; }
      .sp-month-btn { padding: 10px 14px; font-size: 13px; }
    }
    @media (max-width: 480px) {
      .sp-stats-row { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);
}

/* ───── Progress Ring SVG ───── */
function ProgressRing({ percent, size = 44, stroke = 4, color = "#FF8C00" }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }} role="img" aria-label={`${Math.round(percent)}% complete`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1)" }}
      />
    </svg>
  );
}

export default function StudyPlan() {
  const [activeMonth, setActiveMonth] = useState(0);
  const [expandedWeek, setExpandedWeek] = useState(0);
  const [completedItems, setCompletedItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sp-completed") || "{}"); }
    catch { return {}; }
  });

  useEffect(() => { injectStyles(); }, []);

  useEffect(() => {
    localStorage.setItem("sp-completed", JSON.stringify(completedItems));
  }, [completedItems]);

  const toggleComplete = useCallback((key) => {
    setCompletedItems(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const currentMonth = MONTHS[activeMonth];
  const totalItems = MONTHS.reduce((acc, m) => acc + m.weeks.reduce((a, w) => a + w.items.length, 0), 0);
  const completedCount = Object.values(completedItems).filter(Boolean).length;
  const percent = totalItems ? Math.round((completedCount / totalItems) * 100) : 0;

  // Per-month completion
  const monthCompleted = (mIdx) => {
    const m = MONTHS[mIdx];
    let done = 0, total = 0;
    m.weeks.forEach((w, wi) => w.items.forEach((_, ii) => {
      total++;
      if (completedItems[`${mIdx}-${wi}-${ii}`]) done++;
    }));
    return { done, total };
  };
  const mc = monthCompleted(activeMonth);

  // Per-week completion
  const weekCompleted = (wi) => {
    const w = currentMonth.weeks[wi];
    let done = 0;
    w.items.forEach((_, ii) => { if (completedItems[`${activeMonth}-${wi}-${ii}`]) done++; });
    return done;
  };

  const phaseDesc = currentMonth.id <= 2
    ? "Foundation — go slow, understand deep. No shortcuts."
    : currentMonth.id === 3
      ? "Architect's mindset — design systems, test everything."
      : currentMonth.id === 4
        ? "Expanding frontend breadth with the same depth"
        : currentMonth.id === 5
          ? "Everything comes together in one real project"
          : "Sharpen, rehearse, walk in confident.";

  return (
    <div className="sp-root">
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;800&family=Outfit:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      <div className="sp-container">

        {/* ── Header ── */}
        <header className="sp-header" role="banner">
          <h1 className="sp-title">Interview Ready by September</h1>
          <p className="sp-subtitle">April → September 2026 · Deep understanding, not surface prep</p>
        </header>

        {/* ── Stats Row ── */}
        <div className="sp-stats-row" role="region" aria-label="Study statistics">
          <div className="sp-stat-card">
            <div className="sp-stat-icon" style={{ background: "rgba(255,140,0,0.12)" }}>
              <ProgressRing percent={percent} />
            </div>
            <div>
              <div className="sp-stat-label">Overall Progress</div>
              <div className="sp-stat-value" style={{ color: "#FF8C00" }}>{percent}%</div>
              <div className="sp-stat-sub">{completedCount} of {totalItems} topics</div>
            </div>
          </div>

          <div className="sp-stat-card">
            <div className="sp-stat-icon" style={{ background: `${currentMonth.color}18`, fontSize: 22 }}>
              {currentMonth.icon}
            </div>
            <div>
              <div className="sp-stat-label">Current Phase</div>
              <div className="sp-stat-value" style={{ color: currentMonth.color, fontSize: 16 }}>{currentMonth.month}</div>
              <div className="sp-stat-sub">{mc.done}/{mc.total} completed</div>
            </div>
          </div>

          <div className="sp-stat-card">
            <div className="sp-stat-icon" style={{ background: "rgba(255,255,255,0.06)", fontSize: 18 }}>📅</div>
            <div>
              <div className="sp-stat-label">Weekdays</div>
              <div className="sp-stat-value" style={{ color: "#C0B8D0", fontSize: 16 }}>{DAILY_SCHEDULE.weekday.hours}</div>
              <div className="sp-stat-sub">{DAILY_SCHEDULE.weekday.split}</div>
            </div>
          </div>

          <div className="sp-stat-card">
            <div className="sp-stat-icon" style={{ background: "rgba(255,255,255,0.06)", fontSize: 18 }}>🗓️</div>
            <div>
              <div className="sp-stat-label">Weekends</div>
              <div className="sp-stat-value" style={{ color: "#C0B8D0", fontSize: 16 }}>{DAILY_SCHEDULE.weekend.hours}</div>
              <div className="sp-stat-sub">{DAILY_SCHEDULE.weekend.split}</div>
            </div>
          </div>
        </div>

        {/* ── Overall Progress Bar ── */}
        <div className="sp-progress-wrap" role="progressbar" aria-valuenow={completedCount} aria-valuemin={0} aria-valuemax={totalItems} aria-label="Overall study progress">
          <div className="sp-progress-top">
            <span className="sp-progress-label">Total Progress</span>
            <span className="sp-progress-count">{completedCount} / {totalItems}</span>
          </div>
          <div className="sp-progress-track">
            <div className="sp-progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>

        {/* ── Month Tabs ── */}
        <nav className="sp-month-tabs" role="tablist" aria-label="Study months">
          {MONTHS.map((m, i) => {
            const active = activeMonth === i;
            const mComp = monthCompleted(i);
            return (
              <button
                key={m.id}
                role="tab"
                aria-selected={active}
                aria-controls={`month-panel-${m.id}`}
                id={`month-tab-${m.id}`}
                onClick={() => { setActiveMonth(i); setExpandedWeek(0); }}
                className="sp-month-btn"
                style={{
                  border: active ? `2px solid ${m.color}` : "2px solid transparent",
                  background: active ? `${m.color}14` : "rgba(255,255,255,0.03)",
                  color: active ? m.color : "#8B8BA7",
                }}
              >
                <span className="sp-month-icon">{m.icon}</span>
                <span className="sp-month-name">{m.month}</span>
                {mComp.done > 0 && (
                  <span style={{
                    fontSize: 10,
                    fontFamily: "'JetBrains Mono', monospace",
                    opacity: 0.7,
                    marginLeft: 2,
                  }}>
                    {mComp.done}/{mComp.total}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Phase Header ── */}
        <div
          className="sp-phase"
          role="region"
          aria-label={`Phase ${currentMonth.id}`}
          id={`month-panel-${currentMonth.id}`}
          style={{
            background: `${currentMonth.color}0C`,
            border: `1px solid ${currentMonth.color}25`,
          }}
        >
          <div className="sp-phase-title" style={{ color: currentMonth.color }}>
            Phase {currentMonth.id}: {currentMonth.phase}
          </div>
          <div className="sp-phase-desc">{phaseDesc}</div>
        </div>

        {/* ── Weeks ── */}
        <div className="sp-weeks" role="region" aria-label="Weekly breakdown">
          {currentMonth.weeks.map((week, wi) => {
            const isOpen = expandedWeek === wi;
            const wDone = weekCompleted(wi);
            const weekNum = wi + 1;
            return (
              <div key={wi} className={`sp-week ${isOpen ? "sp-week--active" : ""}`}
                style={isOpen ? { borderColor: `${currentMonth.color}35` } : undefined}
              >
                <button
                  className="sp-week-header"
                  onClick={() => setExpandedWeek(isOpen ? -1 : wi)}
                  aria-expanded={isOpen}
                  aria-controls={`week-content-${wi}`}
                >
                  <div className="sp-week-left">
                    <div className="sp-week-num" style={{
                      background: `${currentMonth.color}18`,
                      color: currentMonth.color,
                    }}>
                      W{weekNum}
                    </div>
                    <div>
                      <div className="sp-week-title">{week.title}</div>
                      <div className="sp-week-meta">
                        {week.items.length} topics · {wDone}/{week.items.length} done
                      </div>
                    </div>
                  </div>
                  <span className={`sp-week-chevron ${isOpen ? "sp-week-chevron--open" : ""}`}>
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <div className="sp-items" id={`week-content-${wi}`} role="list">
                    {week.items.map((item, ii) => {
                      const key = `${activeMonth}-${wi}-${ii}`;
                      const typeInfo = TYPE_COLORS[item.type];
                      const done = completedItems[key];
                      return (
                        <div
                          key={ii}
                          role="listitem"
                          className={`sp-item ${done ? "sp-item--done" : ""}`}
                          onClick={() => toggleComplete(key)}
                          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleComplete(key); } }}
                          tabIndex={0}
                          aria-label={`${item.topic} — ${done ? "completed" : "not completed"}`}
                          style={{
                            background: done ? "rgba(255,255,255,0.02)" : typeInfo.bg,
                            border: `1px solid ${done ? "rgba(255,255,255,0.06)" : typeInfo.border + "30"}`,
                          }}
                        >
                          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, borderRadius: "0 3px 3px 0", background: done ? "#4CAF50" : typeInfo.border, opacity: done ? 0.4 : 0.6 }} />
                          <div
                            className={`sp-checkbox ${done ? "sp-checkbox--checked" : ""}`}
                            style={{
                              borderColor: done ? "#4CAF50" : typeInfo.border,
                              background: done ? "#4CAF50" : "transparent",
                            }}
                            aria-hidden="true"
                          >
                            {done && "✓"}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className={`sp-item-topic ${done ? "sp-item-topic--done" : ""}`}>
                              {item.topic}
                              <span
                                className="sp-item-badge"
                                style={{
                                  background: `${typeInfo.border}18`,
                                  color: typeInfo.border,
                                }}
                              >
                                {typeInfo.icon} {typeInfo.label}
                              </span>
                            </div>
                            <div className={`sp-item-detail ${done ? "sp-item-detail--done" : ""}`}>
                              {item.detail}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Resources ── */}
        <div className="sp-resources" role="region" aria-label="Key resources">
          <div className="sp-resources-title">📚 Key Resources</div>
          <div className="sp-resources-grid">
            <div className="sp-resource-item"><strong>DSA:</strong> NeetCode 150 (medium focus) · LeetCode company tags</div>
            <div className="sp-resource-item"><strong>Java:</strong> Effective Java (Bloch) · Java Concurrency in Practice</div>
            <div className="sp-resource-item"><strong>Spring:</strong> Spring Docs + Baeldung deep dives · Boot source code</div>
            <div className="sp-resource-item"><strong>System Design:</strong> ByteByteGo · DDIA (Kleppmann) · RESHADED</div>
            <div className="sp-resource-item"><strong>JS / React:</strong> javascript.info · React docs · Kent C. Dodds blog</div>
            <div className="sp-resource-item"><strong>Testing:</strong> Testcontainers docs · Practical Unit Testing</div>
          </div>
        </div>

        <footer className="sp-footer" role="contentinfo">
          tap items to mark complete · progress saved locally · @bytecodebreww
        </footer>
      </div>
    </div>
  );
}
