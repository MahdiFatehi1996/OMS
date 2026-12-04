# Embedded skills

Ten `emb-<topic>-best-practices` skills cover embedded firmware. `embedded-build` matches them to the work signals and `build` calls it before choosing a mode. Invoking `/embedded-build` directly selects the practices and starts `build`.

| Skill | Use for |
| --- | --- |
| `emb-architecture-best-practices` | Firmware structure, seams, and production requirements |
| `emb-hardware-best-practices` | Datasheets, board headers, registers, timers, bring-up |
| `emb-interrupts-best-practices` | ISR discipline, priorities, and latency |
| `emb-event-flow-best-practices` | State machines, watchdogs, and main loops |
| `emb-peripherals-best-practices` | Buses, DMA, buffers, storage, displays, sensors |
| `emb-debugging-best-practices` | Hard faults, release-only bugs, core dumps |
| `emb-connectivity-best-practices` | OTA updates, protocols, security, fleet rollout |
| `emb-optimization-best-practices` | Code size, RAM, speed, and map files |
| `emb-math-best-practices` | Fixed point, filters, averages, scaling |
| `emb-power-best-practices` | Current measurement, sleep modes, clock scaling |

`embedded-build` loads only skills whose signal appears in the ticket, the files being changed, or the repo. It reports the selection as one `Embedded practices:` line; `build` reuses that line instead of selecting again.
