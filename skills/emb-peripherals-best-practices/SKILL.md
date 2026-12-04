---
name: emb-peripherals-best-practices
description: Peripheral communication and data flow in embedded firmware. Use when writing UART, SPI, I2C, or USB drivers, configuring DMA and FIFOs, sizing circular buffers, or integrating flash, displays, and sensors.
---

# Embedded Peripherals

Apply these rules to every bus, stream, and storage path.

## Bus and driver

- **Choose the bus by properties.** Clocking, duplex, addressing, distance, and protocol layers decide driver cost; match the bus to the job before writing code.
- **Bring up against the timing diagram.** Use a scope or logic analyzer; check TX/RX and clock/data pairs first when a part stays silent.
- **Match the electrical layer.** Confirm voltage levels, drive strength, and termination before connecting two parts; a protocol match is not an electrical match.
- **Keep pinmux in the board layer.** Protocol code takes a configured bus, not a port number.

## Move the data

- **Use FIFO or DMA for streams.** Compute the FIFO threshold from bus rate and worst-case interrupt latency; ping-pong DMA for continuous data.
- **Make circular buffers predictable.** Power-of-two size, atomic index updates, and one documented overflow policy: drop new, overwrite old, or skip.
- **Buffer the rate mismatch and count the latency.** Size buffers for producer and consumer speed differences; include every buffered stage in the end-to-end delay.
- **Choose the overload behavior.** When the system falls behind, decide explicitly whether to drop, overwrite, skip, or degrade processing.
- **Size bandwidth for the worst case.** Sample rate × channels × sample size through every bus, processing stage, buffer, and memory path, with margin.

## Store and display

- **Design flash for power loss and wear.** Plan erase blocks, write-cycle limits, checksummed records, and interrupted-write recovery; prefer a vendor KV store or filesystem.
- **Version display and asset data.** Pack fonts and images into an asset binary, generate an offset header, and ship the asset version with the firmware.
- **Give sensors a known state.** Define units, calibration, data-ready handling, and a bounded refresh rate; test with known inputs and a known-good pattern.

**Done when** every stream has a measured bandwidth, a sized buffer, and an explicit overflow policy.
