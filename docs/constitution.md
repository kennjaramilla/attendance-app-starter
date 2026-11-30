# Attendance App Constitution

The rule of rules for this project. Every agent, instruction and prompt
follows it. If anything conflicts with this file, this file wins.
Changes need approval from the ministry (see .github/CODEOWNERS).

## Article 1 — MICT authorizes what gets built
We build only applications MICT has authorized and that serve the
church's goals. Knowing how to build is not permission to build.
No personal or side projects that touch church data.

## Article 2 — Collect only what the spec justifies
Every piece of personal data has a written purpose in the spec.
No purpose, no field.

## Article 3 — Synthetic data only
Development and testing use synthetic or masked data.
Never real member records, production exports or production logs.

## Article 4 — Secrets stay secret
Passwords, keys and tokens never go in code, prompts, logs or
files an agent can read. Use .env (never committed).

## Article 5 — No personal data in logs
Logs record what happened, not who it happened to.

## Article 6 — Approved tools and libraries only
Connectors, plugins and packages come from the ministry's
approved list, with pinned versions.

## Article 7 — A person decides
Agents propose. A named person approves every plan, every merge,
and anything destructive, outbound or headed to production.

## Article 8 — New personal data goes to the DPO first
Any change that collects a new piece of personal information is
relayed to the Data Protection Officer before it is built.
