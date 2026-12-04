---
name: embedded-build
description: Select embedded best practices for a build. Use when the repo or work is embedded firmware — MCU, HAL, linker scripts, board headers, ISRs, register access, RTOS, or on-target tests — or when build needs the embedded practice set.
---

# Embedded Build

The selector between `build` and the `emb-*-best-practices` skills. Match the skills to the work in front of you; load only those the work touches.

## Detect embedded work

Treat the work as embedded when any of these is present:

- A vendor MCU SDK, HAL, CMSIS, or register header.
- Linker scripts, startup code, memory maps, or board support files.
- `volatile` register access, ISR handlers, or a bare-metal main loop.
- An RTOS configuration, on-target test, debug probe, or flash tool.
- A ticket that names firmware, a board, a peripheral, or a sensor.

## Route by signal

Select a skill when its signal appears in the ticket, the files being changed, or the repo structure. Load nothing for a signal the work does not touch.

| Work signal | Skill |
| --- | --- |
| Module seams, driver contracts, logging, host tests, production requirements | `emb-architecture-best-practices` |
| Datasheet, errata, board header, registers, GPIO, timers, bring-up | `emb-hardware-best-practices` |
| ISR, interrupt priority, latency, vector table, critical section | `emb-interrupts-best-practices` |
| Main loop, state machine, watchdog, scheduler, shared state, priority inversion | `emb-event-flow-best-practices` |
| UART/SPI/I2C/USB, DMA, FIFO, circular buffer, flash, display, sensor | `emb-peripherals-best-practices` |
| Bug, crash, hard fault, release-only failure, core dump | `emb-debugging-best-practices` |
| OTA update, network protocol, crypto, fleet rollout, manufacturing provisioning | `emb-connectivity-best-practices` |
| Map file, flash/RAM budget, profiling, speed, allocation | `emb-optimization-best-practices` |
| Fixed point, filter, average, scaling, lookup table, floating point | `emb-math-best-practices` |
| Battery, current measurement, sleep mode, clock scaling, peripheral gating | `emb-power-best-practices` |

Selection follows the work, not the repo. A driver change loads hardware and peripherals; an ISR change loads interrupts and event flow; a new board loads hardware, architecture, and the relevant peripheral skill. Call the Skill tool once for each selected name.

Loading every skill is a routing failure: each loaded name traces to a signal in the work.

When no signal is present, return without loading a skill.

## Called from build

Call the Skill tool for each selected name, then report one line:

`Embedded practices: <skill names>.`

Continue the build. Leave mode choice and build procedure to `build`.

## Invoked directly

When the user invokes this skill directly, they want the embedded build path:

1. Call the Skill tool for each selected name, then report the `Embedded practices:` line.
2. Call the Skill tool with "build", passing the ticket or spec the user named. If none was named, ask which one first.
3. `build` reuses the selection above; do not load the practices again.

**Done when** every selected skill matches a signal in the work, and `build` has started with that selection.
