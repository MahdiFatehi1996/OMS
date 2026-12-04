---
name: emb-optimization-best-practices
description: Firmware code size, RAM, and speed optimization. Use when flash or RAM exceeds budget, a hot path is too slow, or reviewing map files, profiling, allocation, and compiler output.
---

# Embedded Optimization

Apply these rules when a resource budget is at risk.

## Measure

- **Read the map file first.** Find the largest code, data, and library consumers; diff the map before and after each change.
- **Profile the hot path on target.** Optimize loops and frequently executed code; leave initialization and rare paths alone until measured.
- **Keep a scorecard.** Record bytes and cycles before and after; revert a change with no measured win.

## RAM and code space

- **Remove dynamic allocation.** Use fixed pools, ping-pong buffers, or circular buffers for deterministic RAM and no fragmentation.
- **Measure worst-case stack.** Follow the deepest call chain, include ISR nesting, and leave guard space.
- **Audit library cost.** `printf`, floating point, and C++ runtime features pull in code; check the map and replace with a smaller path where it pays.
- **Keep constants and strings in flash.** Avoid RAM copies, deduplicate strings, and let the linker place read-only data.
- **Trade code space for cycles deliberately.** Macros, inlining, and tables each have a cost; choose per hot path and record why.

## Speed

- **Fix the algorithm before the compiler.** A better data structure or fewer passes beats instruction tuning; measure the change.
- **Tune compiler flags, then assembly.** Use the optimizer's report and the map file; hand-written assembly stays for the measured bottleneck.
- **Count maintainability as a cost.** Shared buffers and overlays save bytes but raise coupling; document the invariant and the owner.
- **Budget headroom at design time.** Leave RAM, flash, and cycles for late fixes; track usage continuously instead of discovering the ceiling at ship.

**Done when** every optimization has a before-and-after number and the resource budget still has stated headroom.
