# Changelog

All notable changes to this project are documented here.

## 1.6.9

- Selected mode glow and the Start button shadow remain visible while focused.
- Keyboard navigation uses an accent-colored focus frame on buttons.
- Late failures from an older mode selection cannot roll back a newer selection.
- Service-call failures are logged to the browser console without adding a new card message.
- Uses `aria-pressed` for mode state and `TAG` for custom-element registration.

## 1.6.1

- Removed Android tap and focus highlight from card buttons so circular controls do not show a square focus frame.

## 1.6.0

- LED separator now illuminates for the first 500 ms of each second and turns off for the next 500 ms.
- During cooking, separator flashes are synchronized with the local countdown second rather than Home Assistant polling updates.
- In Idle, the appliance display shows the current HH:MM in the Home Assistant time zone, with seconds derived from the device clock hosting the card.
- The selected cooking time remains visible only on the wheel while idle; after Start, the appliance display switches to the live countdown.
- Completed cooking continues to show 00:00; offline state shows --:--.
- Paused cooking keeps the existing full-display blinking behavior.

## 1.5.0

- Initial repository publication of Viomi Microwave Card.
- HACS/Marketplace metadata and documentation added.
- CI validation and automated GitHub release workflow added.
- Documentation aligned with the Viomi VBMO01 local integration.
