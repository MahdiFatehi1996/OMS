---
name: emb-debugging-best-practices
description: Firmware debugging for hard faults, release-only bugs, and field crashes. Use when diagnosing embedded code, reading fault registers, creating core dumps, or a bug appears only with optimization enabled.
---

# Embedded Debugging

Apply these rules when firmware misbehaves, crashes, or fails only in the release build.

## First moves

- **Enable every compiler warning and fix them all.** Do this before deep debugging; the fault class is usually visible in the compiler output.
- **Run the checklist.** Power, clock, reset, correct image, silicon revision, and errata before the first hypothesis.
- **Reproduce small, then explain.** Shrink the repro, bisect to the last known-good version, and state the mechanism before editing.
- **Record the failing command and output.** Rerun the same check after the fix; the bug is done when the original symptom is gone.

## Release-only bugs

- **Test the optimized build.** A bug that appears only with optimization points at `volatile`, initialization, bounds, or timing.
- **Check the assumptions the optimizer exploits.** Mark shared state `volatile`, initialize every path, and pad arrays to expose off-by-one writes.
- **Change one variable at a time.** Add the debug print, the delay, or the build flag alone, then rerun the exact failing case.

## Hard faults

- **Read the fault evidence.** Fault status registers, stacked PC and LR, and stack pointer first; map addresses to symbols before guessing.
- **Keep a field core dump.** Reserve RAM the startup code will not clear; store a validity key, fault cause, registers, and stack pointer; log it after reboot, then erase.
- **Walk the stack.** Use the frame pointer or stack dump to recover the call chain; confirm the faulting address falls in a known section.

## Method

- **Patch mechanisms, not symptoms.** A delay, retry, or ignored error needs a stated cause; otherwise it hides the next failure.
- **Keep cleverness local.** A bit trick or hand-tuned loop gets a test and a one-line note; cleverness spread across modules is where impossible bugs live.
- **Alternate reproduction and explanation.** For "impossible" bugs, list every possible cause, test one at a time, and explain each result aloud.
- **Tag debug output.** Use a unique prefix, remove it with one grep, and account for the timing change it introduces.

**Done when** the original symptom has a minimal repro, a stated mechanism, and a passing check on the optimized build.
