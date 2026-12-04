---
name: emb-interrupts-best-practices
description: Interrupt handling and latency control on bare-metal firmware. Use when writing ISRs, sharing data with interrupts, configuring priorities and the vector table, or measuring interrupt latency.
---

# Embedded Interrupts

Apply these rules to every interrupt source.

## Handler discipline

- **Keep the ISR to a signal.** Set a flag or unblock a task; do the work in the main loop.
- **Use only reentrant code in an ISR.** `printf`, `malloc`, and objects with hidden state stay out; share through `volatile` flags and critical sections.
- **Save and restore the interrupt mask.** Critical sections return the previous state and restore it; name the function so callers know it masks interrupts.
- **Budget the stack for nesting.** Include the deepest ISR chain, the context frame, and the main stack in the worst-case calculation.

## Configure and route

- **Initialize the vector table.** Give every source a valid handler and point unused entries at a default trap that records the cause.
- **Configure while masked.** Disable the source, initialize it, enable the peripheral bit and the global or NVIC bit, then drain every pending cause.
- **Assign priorities by deadline.** Rank sources by required response time; enable nesting only where latency demands it and the stack budget allows.
- **Handle multiple sources.** Read the cause or status register after the first hit and keep servicing until the source is clear.

## Choose interrupts deliberately

- **Justify each interrupt.** Prefer polling or a system tick unless the event is time-critical, expensive to poll, or rare.
- **Measure the worst case.** ISR duration plus masked time plus handler latency must fit the deadline; record the number.
- **Reserve nonmaskable interrupts for catastrophe.** Keep the handler minimal, avoid assumptions about system state, and log enough to diagnose the reset.

**Done when** every ISR is short and reentrant-safe, every source has a valid handler, and the measured worst-case latency fits its deadline.
