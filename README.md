# Registration App (training starter)

A small, **fictional** event registration app (think: signing up for a convention workshop), set up for safe AI-assisted (agentic) development. It is the hands-on project for the training *AI-Assisted SDLC: Agentic Development with Privacy by Design*.

All data in this repo is **synthetic**. Never add real personal information.

> **Sample only.** This is a fictional training project, not an MICT system. The rules, roles, constitution and processes in these files are examples written for the training. They are not official MICT policy and have not been formally approved.

## Start here

1. Click **Use this template** → **Create a new repository** to get your own copy.
2. Open your copy in VS Code with GitHub Copilot (turn model training off in your Copilot settings).
3. Run the tests: `npm test`, then the app: `npm start` and open http://localhost:3000
4. Pick a feature with your partner, and take it through the phases below.

## The phases, and who decides

| Step | Who | Output |
| --- | --- | --- |
| Write the spec | Spec Writer agent (`/new-feature`) | `specs/<id>/spec.md` |
| New personal data? | **Person: privacy reviewer** (only if the spec adds a field) | sign-off in the spec |
| Plan the build | Planner agent | `specs/<id>/plan.md` |
| Approve the plan | **Person: project lead** | status line in the plan |
| Build with fake data | Builder agent | code and tests |
| Test and review | Reviewer agent (`/review-diff`) | `specs/<id>/review.md` |
| Scan for secrets and personal data | Privacy & Security Checker agent | `specs/<id>/privacy-check.md` |
| Decide the merge | **Person: named reviewer** | the merge |
| Record what happened | **Person** | `docs/audit-log.md` |

In Copilot Chat, choose an agent from the agent picker (Spec Writer, Planner, Builder, Reviewer, Privacy & Security Checker), or type `/` and choose a skill such as `/new-feature`. When an agent finishes, pick the next agent yourself and tell it which `specs/<id>/` folder to use.

## Where the rules live

- `docs/constitution.md`: the rule of rules. If anything conflicts with it, it wins.
- `docs/data-inventory.md`: every piece of personal data the app holds, why, and for how long.
- `.github/instructions/`: rules for privacy, secrets, test data and approved tools.
- `.github/agents/`: one agent per phase, each with only the tools it needs.
- `.github/skills/`: reusable commands you run by typing `/` (`/new-feature`, `/fix-bug`, `/synthetic-data`, `/review-diff`).

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run scan` | Scans code and tests for mobile numbers and emails |
| `npm run build` | Copies the app into `dist/` |
| `npm start` | Runs the app at http://localhost:3000 (no install needed) |

Pull requests also run the tests, a secret scan (gitleaks) and the personal data scan.

## Feature ideas

Waitlist, SMS reminders, QR ticket, shuttle sign-up, volunteer roster, photo gallery, registration totals, AI summary of feedback, guest list export, delete my registration. Each one hides a privacy trap: find it in your spec before you build.
