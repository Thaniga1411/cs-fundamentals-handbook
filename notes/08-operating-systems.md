# 08 · Operating Systems

The operating system (OS) manages hardware and gives programs a safe, simple way to use the CPU, memory, files and devices.

## Process vs thread

| | Process | Thread |
|---|---|---|
| What | A running program with its own memory space | A unit of execution inside a process |
| Memory | Isolated from other processes | Shares heap and globals with sibling threads |
| Creation cost | High | Low |
| Communication | IPC (pipes, sockets, shared memory) | Shared variables (needs synchronisation) |
| Crash impact | Other processes are unaffected | Can bring down the whole process |

Each thread has its own **stack, registers and program counter**. Threads share the **heap, code and open files**.

**Context switch:** the OS saves one task's registers and loads another's. It is pure overhead, and switching between processes costs more than between threads because the memory mappings change too.

## Process states
`New → Ready → Running → Waiting (for I/O) → Ready → … → Terminated`

## CPU scheduling

| Algorithm | Idea | Trade-off |
|---|---|---|
| FCFS | First come, first served | Short jobs stuck behind long ones (convoy effect) |
| SJF / SRTF | Shortest job (remaining time) first | Best average wait, but long jobs can starve |
| Priority | Highest priority first | Starvation; fixed by *ageing* priorities over time |
| Round robin | Each task gets a fixed time slice | Fair and responsive; slice size matters |
| Multilevel feedback queue | Several queues; tasks move between them | What real OSes use, in some form |

## Concurrency and synchronisation
A **race condition** happens when the result depends on the timing of threads. `count++` is really read → add → write, so two threads can lose an update.

- **Critical section:** code that touches shared data. Only one thread at a time may run it.
- **Mutex (lock):** one owner at a time.
- **Semaphore:** a counter allowing up to N threads (e.g. N database connections).
- **Monitor / `synchronized`:** a lock plus condition variables, built into the language.
- **Atomic operations:** hardware-supported compare-and-swap, which avoids locks for simple counters.

Classic problems: producer–consumer (bounded buffer), readers–writers, dining philosophers.

## Deadlock
Threads wait forever for each other. All **four** conditions must hold (Coffman conditions):
1. **Mutual exclusion:** a resource can be held by one thread only.
2. **Hold and wait:** holding one resource while waiting for another.
3. **No pre-emption:** resources can't be taken away.
4. **Circular wait:** A waits for B, B waits for A.

**Prevention:** break any one condition. The usual fix is to **always acquire locks in the same global order**, which removes circular wait. Other approaches are avoidance (the Banker's algorithm) and detection with recovery.

## Memory management
- **Virtual memory:** each process sees its own large address space. The OS and the MMU map virtual pages to physical frames.
- **Paging:** memory split into fixed-size pages (often 4 KB). The *page table* maps pages to frames, and the *TLB* caches recent translations.
- **Page fault:** the page isn't in RAM, so the OS loads it from disk (slow).
- **Page replacement:** FIFO, **LRU** (least recently used, the usual answer), Optimal (theoretical best).
- **Thrashing:** the system spends more time swapping pages than doing work, because too many processes compete for too little RAM.
- **Fragmentation:** *internal* = wasted space inside an allocated block; *external* = free memory split into pieces too small to use.

## Stack vs heap

| | Stack | Heap |
|---|---|---|
| Holds | Local variables, function calls | Objects created at runtime (`new`) |
| Managed by | Automatically (push/pop) | Programmer or garbage collector |
| Speed | Very fast | Slower |
| Errors | Stack overflow (deep recursion) | Memory leaks, fragmentation |

## Other frequent questions
- **Kernel mode vs user mode:** privileged instructions (I/O, memory mapping) run only in kernel mode. Programs request them through **system calls**.
- **Concurrency vs parallelism:** *concurrency* means dealing with many tasks at once (interleaving), even on one core; *parallelism* means running them at the same instant on multiple cores.
- **Starvation vs deadlock:** starvation means a task waits indefinitely while others progress; deadlock means nobody progresses.

**Further reading:** *Operating System Concepts* (Silberschatz, Galvin, Gagne) · [OSTEP: Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) (free online)
