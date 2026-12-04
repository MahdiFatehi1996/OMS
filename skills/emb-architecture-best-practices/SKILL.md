---
name: emb-architecture-best-practices
description: Embedded firmware architecture for resource-constrained systems. Use when designing or reviewing firmware structure, module seams, driver contracts, logging, host test seams, or production requirements.
---

# Embedded Architecture

Apply these rules before the structure hardens.

## Map the system

- **Map before cutting.** Draw context, block, and layering views first; name shared resources, timing domains, interrupt owners, and the module that owns each peripheral.
- **Box responsibilities, not part numbers.** Model the function (sensor, storage, UI) and keep the chosen chip behind the box, so a replacement changes one adapter.
- **Cut at change seams.** Put an interface wherever a part, bus, or requirement can change independently; give each axis of change its own seam.

## Set the interfaces

- **Keep hardware at the edge.** Application code calls a board or driver interface; chip headers, register addresses, and pin numbers stay in the board layer.
- **Use one driver contract.** Open, close, read, write, and ioctl (or the repo's equivalent) at every driver boundary; stack adapters instead of adding special cases.
- **Delegate, don't reach through.** A module asks its collaborator for a service; it does not read or write the collaborator's internals.
- **Make logging a subsystem.** Levels, transport (serial, RAM, LED), and a global off switch behind one interface; callers log events, not bytes.
- **Run the core on the host.** Separate I/O from algorithms and replay captured inputs, so logic changes get fast regression tests without a board.
- **Define failure behavior per subsystem.** Choose degrade-gracefully or halt-safely, standardize a small error-code set, and state which faults are recoverable.

## Design for the product

- **Treat production as architecture.** Update path, watchdog, sleep states, error policy, and manufacturing test are design inputs, not end-of-project chores.
- **Budget the resources up front.** State the RAM, flash, cycles, and power available, plus the headroom for late fixes; revisit the budget at each milestone.
- **Keep the prototype and the product distinct.** A development board proves feasibility; production needs the constraints, update path, and test access the board hides.

**Done when** every changing part has a named seam, every production requirement has an owner, and the core logic builds and tests on the host.
