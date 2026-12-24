# React Adapter

The React adapter contains starter examples, not a published React package. Import NEXORA styles once from the application entry point. Keep controlled state, data fetching, and authorization in the host application.

For SSR, do not access `window` during render. Use `useId()` for stable label/error associations and make asynchronous effects cancellable.
