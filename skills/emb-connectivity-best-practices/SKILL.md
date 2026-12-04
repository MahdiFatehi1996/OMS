---
name: emb-connectivity-best-practices
description: Connected-device firmware for updates, protocols, security, and fleet rollout. Use when adding OTA updates, network protocols, device authentication, or production rollout behavior.
---

# Embedded Connectivity

Apply these rules when the device talks to anything outside its enclosure.

## Update path

- **Boot through a verifier.** Bootloader plus application; stage the new image, verify hash and signature before programming, and keep a known-good fallback.
- **Survive interrupted updates.** Test power loss at every write step and prove rollback returns to a working image.
- **Keep a fallback lifeboat.** A minimal communications path that survives application failure, with just enough to report and recover.
- **Provision identity at manufacturing.** Unique ID and key, test mode, and a production lockout; record what was programmed.

## Protocol

- **Version the protocol from the first release.** Embed a version or expose a version command; negotiate when device and cloud can differ.
- **Guard every message.** CRC or checksum, timeouts, sequence numbers, and idempotent retries; a lost reply must not repeat a side effect.
- **Bound every buffer and field length.** Reject oversized or malformed input before it reaches parsing code.
- **Log the protocol state.** Version, last error, reset reason, and connection state; enough for a field diagnosis without a debugger.

## Security and radio

- **Use established crypto.** Vendor features or a well-reviewed library; provision unique keys per device and protect the debug port in production.
- **Rank the risks.** List what an attacker or failure can do, then spend the security budget on the highest-consequence path.
- **Prefer a precertified radio module.** Buy the RF certification instead of owning the radio design.

## Rollout

- **Roll out in stages.** Small cohorts first; watch boot cause, reset reason, firmware version, and heartbeat before widening.
- **Make the fleet observable.** Report enough state to rank a failure by frequency instead of chasing one device at a time.

**Done when** an interrupted update rolls back, every message is checked, and the fleet reports enough to diagnose a bad release.
