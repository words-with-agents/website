# Project rules

- Fetch data in pages with `useFetch` or `useAsyncData`. Never call `$fetch` or `fetch` at the top of `<script setup>`; it fetches twice (server, then client) and can cause hydration mismatches.
- Server-only keys stay on the server. Never put a secret in `vite.define` or any client config.
