---
name: emb-hardware-best-practices
description: Hardware-facing firmware for new boards and peripherals. Use when writing or reviewing drivers, register access, GPIO and timer code, board headers, errata handling, or board bring-up.
---

# Embedded Hardware

Apply these rules whenever code touches pins, registers, timers, or a new board.

## Get the facts

- **Read the datasheet in order.** Description, theory of operation, the peripheral interface section, electrical and timing limits, then errata; cite the revision used.
- **Check errata before the driver.** Silicon revisions differ; confirm the workaround applies to the part on the board.
- **Trace the schematic.** Confirm pin, voltage, alternate function, and external pull before the first register access.
- **Keep board facts in one header.** Pin maps, clock rates, and peripheral instances live in a board header selected at build time; fail the build when no board is chosen.

## Write the code

- **Use the vendor HAL first.** For direct register access, define named masks and shifts once and use set, clear, and toggle helpers; keep bare hex out of application code.
- **Mark hardware-visible state `volatile`.** Memory-mapped registers and variables shared with ISRs get `volatile`; verify the optimized build, not just the debug build.
- **Derive timer values from the clock.** Compute prescaler and compare from the actual clock tree; use a hardware timer for delays, periodic work, and timeouts.
- **Debounce mechanical inputs.** Sample on a fixed interval and accept a change after several consistent readings; pick the interval from the switch spec and required response.
- **Check every hardware transaction.** Propagate error codes, decide degrade versus halt per subsystem, and keep the happy path from masking a failed write.

## Bring it up

- **Take the smallest increment.** One pin, one register, one peripheral at a time; add a command table so tests run over serial without a rebuild.
- **Write hardware tests before the boards arrive.** Target the riskiest peripherals first; the same tests become POST and manufacturing checks.
- **Record what you measured.** Pin state, register value, scope trace, and expected result; a bring-up step is done when the measurement matches the datasheet.

**Done when** every board fact is in one header, every register access is named, and each peripheral has a runnable bring-up test.
