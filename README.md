# Railway ticket interface · Expo

A mobile UI study of the journey from a booking menu to a sample ticket. The home screen groups common actions, ticket categories and station selection into a compact layout.

<p align="center">
  <img src="docs/screenshots/booking-menu.png" width="42%" alt="Mobile booking menu with journey categories, station placeholders and quick actions">
</p>

*The [home screen](app/index.tsx) rendered in an isolated Expo web preview. The project uses sample data and has no authority to issue tickets. It is independent of the railway operator.*

## Follow the screen flow

- [Home](app/index.tsx) groups travel options and handles the **Show Ticket** action.
- [Ticket route](app/show-ticket.tsx) passes [sample properties](ticketMockData.ts) into the display component.
- [Presentation components](app/components/uts/) separate station information, passenger class, fare details and actions. The web and native layouts have distinct implementations.

## Local preview

The repository includes a Bun lockfile. From the project root, install dependencies and use the local Expo CLI.

```sh
bun install
bunx expo start --localhost
```

Choose a simulator or emulator in Expo. Check text wrapping and touch targets at several phone widths. The project scripts also reference a hosted development service. The command above keeps the preview local.

**For interface demonstration only.** Screens in this project cannot be used for travel, payment or fare validation.
