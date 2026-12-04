---
name: emb-math-best-practices
description: Fixed-point and resource-constrained math for embedded targets. Use when implementing filters, averages, scaling, lookup tables, or replacing floating point on a small processor.
---

# Embedded Math

Apply these rules when implementing calculation on a constrained processor.

## Choose the representation

- **Reuse a proven algorithm.** Start with a numerical library, vendor DSP routine, or published implementation; adapt it only after it works.
- **Set the accuracy budget first.** Quantify input range, output range, and allowed error; the cheapest representation that meets it wins.
- **Prefer fixed point without an FPU.** Use Q formats and explicit scaling; check the map file because `printf` can pull in floating-point support.
- **State the units and scale.** Put them in the type or variable name, and keep one scale per signal path.

## Do the arithmetic

- **Turn constant division into shifts and multiplies.** Keep periodic constants as powers of two; use compile-time constants so the compiler folds them.
- **Guard overflow and truncation.** Widen intermediates for the worst case, saturate where the output has limits, and test the boundaries.
- **Choose the average for the job.** Rolling or cumulative averages for smooth data, median for spikes; size the window and guard the accumulator.
- **Trade table memory for cycles.** Use lookup tables with known interpolation error, or a polynomial with a measured error bound.
- **Keep the algorithm inside its valid range.** Clamp inputs before the transfer function; document where linearity or monotonicity stops.

## Verify

- **Test against a reference.** Compare extremes, zero, negative values, saturation, and a known-good implementation on the host.
- **Sweep the input range.** Check the full range, not one nominal value; log the worst observed error.

**Done when** the chosen representation meets a stated error bound and the extremes have been run.
