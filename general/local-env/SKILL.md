---
name: local-env
description: Run, reset, verify or extend a project's local containerized environment. Use when adding a new service or dependency to test locally first, changing compose, proxy, database or identity-provider config, or when asked to start, reset, smoke-test or trust the local environment.
---

# Local environment

Anything new is tested locally before it goes anywhere else. Keep the local stack shaped like production: same components, same TLS, same config style.

## 1. Discover, do not assume
Read the repo's own entry points first: the local-env README (for example `deploy/local/README.md`), the Makefile or task runner, the compose file, and any `scripts/` folder. Use the project's commands, not raw ones. Project-specific facts (hostnames, ports, tool paths, gotchas) live in that README, not here.

## 2. Operate
- Know the five verbs: start, stop, reset from nothing, seed, smoke-check. If one is missing, add it as a script and wire it into the task runner.
- A smoke check exits 0 only if every service is healthy, and tests through the public entry point, not just the container.
- Test a reset from nothing, not only a restart. First-run-only logic (database init, realm import) is invisible otherwise.
- Never print, commit or log generated secrets or certificates. Generate them by script and git-ignore them.
- Anything that changes the machine (installing a tool, a system trust store, PATH) needs the owner's OK first: use the `install-missing-tool` skill.

## 3. Add a service or dependency
1. Pin the image tag. Confirm it exists before using it (`docker manifest inspect <image:tag>`). Never `latest`.
2. Give it a healthcheck, a memory limit, a restart policy, and `depends_on` with `condition: service_healthy`. If the image has no shell or curl, use a probe the image does have, a self-check flag in our own app, or a host-side probe in the smoke script.
3. Configuration comes from environment variables; secrets from a git-ignored env file that a script generates. Add new variables to the example env file and the generator.
4. Expose it the way production would (through the proxy, over TLS, on a named host), not on a random host port. Make sure containers can reach the same public names as the host does.
5. Give a data-owning service its own database and least-privilege role. Remember init scripts run only on an empty volume, so test with a reset.
6. Add monitoring (a metrics scrape, a health endpoint) if the project has an observability stack.
7. Our own service: multi-stage image, non-root, read-only filesystem where possible, schema changes in a separate one-shot job, never on app startup.
8. Add it to the smoke check, run a reset, and run the smoke check.
9. If a decision changed, record it (ADR) and sync the docs.

## 4. Report honestly
Say what was verified by which command and what was not (for example, browser trust, CI on the real host). Leave tasks unchecked when unverified.

## Portable cautions
- Scripts and YAML need LF line endings on Windows checkouts (`.gitattributes`).
- Tools that terminate or intercept TLS may behave differently from the host's HTTP client. Test with the client your users have.
- Pinned versions get upgraded deliberately: change the tag, rerun the checks.
