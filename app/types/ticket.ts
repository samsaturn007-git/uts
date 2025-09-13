// Ticket and journey related types
// Re-export actual types from src to keep this file light.
export * from '../../src/types/ticket';

// Add a default export so Expo Router doesn't warn about a missing default route component.
// This is a no-op and never rendered.
const Placeholder = () => null;
export default Placeholder;