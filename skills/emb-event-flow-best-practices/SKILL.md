---
name: emb-event-flow-best-practices
description: Bare-metal event flow, state machines, watchdogs, and task scheduling. Use when structuring a main loop, handling shared state, designing state machines, adding a watchdog, or choosing a scheduler.
---

# Embedded Event Flow

Apply these rules when deciding where work runs and how events move through the system.

## Shared state

- **Guard every shared read-modify-write.** Use a critical section or atomic primitive even for a single Boolean shared with an ISR.
- **Keep critical sections short.** Copy the value, leave the section, then process; long masked regions turn into latency bugs.
- **Protect deadline tasks from priority inversion.** Keep locks out of high-priority paths or use priority inheritance; a low-priority holder must not block a deadline task indefinitely.

## State machines

- **Enumerate state × event.** Include invalid and out-of-order events; decide ignore, log, or error for each.
- **Separate transitions from actions.** Keep the transition table visible as a whole; table-driven machines make unhandled combinations obvious.
- **Choose the shape by cost and testability.** State-centric, event-centric, table-driven, or state pattern; one machine, one shape, chosen for code size and test access.
- **Test states directly.** Expose each state's action and transition so a host test can drive it without the full system.

## Watchdog and main loop

- **Feed the watchdog from the main loop.** One feed point, timeout longer than the slowest legitimate pass; an ISR-fed watchdog cannot catch a hung loop.
- **Pick one main-loop model.** Polling, timer tick, ISR flags, or a small scheduler; make the choice explicit and keep every wait bounded.
- **Turn waits into states.** A delay loop blocks every event; track elapsed time and return to the loop.
- **Give each active object one queue.** Run to completion, keep state private, and bound the queue depth with an explicit overflow policy.

**Done when** every shared value is guarded, every state and event is accounted for, and the watchdog proves the main loop is alive.
