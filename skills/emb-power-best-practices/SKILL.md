---
name: emb-power-best-practices
description: Battery and low-power firmware design. Use when measuring current, building a power budget, adding sleep modes, gating peripherals, or scaling clock frequency.
---

# Embedded Power

Apply these rules when the product runs on a battery or has a power budget.

## Measure and budget

- **Measure current first.** One power and ground path, programmer and serial disconnected; know whether the meter or series resistor distorts the result.
- **Budget by state.** Components × current × time for each user-visible state, compared with battery capacity; optimize the dominant state.
- **Measure every state on target.** Sleep current, wake sources, and transition time; a budget is a hypothesis until the meter confirms it.

## Cut consumption

- **Gate unused peripherals.** Cut power, hold in reset, or gate clocks; weigh wake-up latency against the saving.
- **Scale the clock to demand.** Slow, medium, and fast modes instead of always running flat out.
- **Batch wake-ups.** A longer tick, coalesced work, and a low-power timer beat frequent short wakes.
- **Choose the sleep watchdog deliberately.** Pick the low-power timer and wake period that still meets the safety requirement.
- **Chain a low-power helper.** A small always-on processor can watch for wake events while the main CPU sleeps.

## Structure the firmware

- **Sleep between interrupts.** ISRs set flags and wake the CPU; the main loop does the work and returns to sleep.
- **Keep wake paths short.** Do the minimum in the wake handler and defer non-urgent work to a batched pass.
- **Track the energy cost of each feature.** New periodic work gets a current and duty-cycle estimate before it ships.

**Done when** every power state has a measured current and the budget closes with margin.
