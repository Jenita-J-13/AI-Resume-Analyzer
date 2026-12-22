# AI Resume Analyzer Test Report

## Summary

This report records checks run on the current checkout for the Frigga Cloud
technical assessment. Automated checks are limited to backend JavaScript syntax,
frontend production build/lint, and the backend dependency audit. No automated
backend test suite is configured, and live API/MongoDB scenarios were not run.

## Executed checks

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| Node runtime: `node --version` | Runtime meets the app's dependency requirements | `v24.19.0` | Passed |
| Backend syntax checks for server, routes, controllers, upload middleware and parser | All listed files parse without syntax errors | Command exited with code 0 | Passed |
| Frontend production build: `npm run build` | Vite creates a production bundle | Build succeeded; 2,218 modules transformed | Passed |
| Frontend lint: `npm run lint` | Oxlint reports no lint errors | Command exited with code 0 and reported no issues | Passed |
| Backend dependency audit: `npm audit` | No known vulnerable dependencies | Found 2 moderate findings in `minimatch`, pulled in through `nodemon`; npm offered a force fix that would install `nodemon@3.1.11` and described it as a breaking change | Failed / remediation pending |
| Whitespace check: `git diff --check` | No patch whitespace errors | Command exited with code 0 | Passed |

No `npm audit fix` or `npm audit fix --force` command was run.

## Manual integration tests — pending

These checks require a running backend and a suitable MongoDB database. They were
not executed as part of this report.

| Test case | Expected result | Actual result | Status |
|---|---|---|---|
| Register with valid name, email and password | Account is saved, password is hashed, and response contains a JWT and safe user fields | Not run; requires API and MongoDB | Pending manual |
| Register with missing fields, malformed email or invalid password | Request returns a client error; no account is created | Not run | Pending manual |
| Login with correct credentials | Credentials are checked and a signed, expiring JWT is returned | Not run | Pending manual |
| Login with malformed email, invalid password or wrong credentials | Invalid input returns a client error; incorrect credentials return unauthorized | Not run | Pending manual |
| Access a protected endpoint with no, malformed or expired JWT | Request is rejected with HTTP 401 | Not run | Pending manual |
| Upload a valid text-based PDF and a valid DOCX with a job description | Text is extracted, recognized skills are compared, recommendations are returned, and an analysis is saved | Not run; needs representative files and database | Pending manual |
| Upload an unsupported format or file over 5 MB | Upload is rejected with a client error | Not run | Pending manual |
| Upload an empty, corrupt, image-only or unreadable resume | Request returns a client error or readable-text validation message; no analysis is saved | Not run | Pending manual |
| Submit an empty or non-string job description | Request returns a client error and does not save an analysis | Not run | Pending manual |
| Open the analysis history API with a valid JWT | Only the authenticated user's analyses are returned, newest first | Not run; source query is scoped to the authenticated user ID | Pending manual |
| Delete an owned analysis; try a malformed or another user's ID | Owned record is removed; malformed ID returns 400; another user's record is not removed | Not run; source deletion query includes both ID and authenticated user ID | Pending manual |
| Check MongoDB persistence after a successful analysis | User and analysis documents persist and the analysis is linked to the owner | Not run; requires database access | Pending manual |
| Check rate limiting and security headers | Authentication attempts are throttled and Helmet headers are present | Not present in this checkout: auth routes have no rate limiter and the Express server does not install Helmet | Not applicable / implementation absent |

## Source-reviewed behavior (not runtime-tested)

- Registration hashes passwords with bcrypt and validates the email and password.
- JWT middleware requires a Bearer token, verifies signature/expiry and resolves
  the user before protected requests.
- Upload middleware restricts MIME types to PDF/DOCX and enforces a 5 MB limit.
- Skill matching is deterministic text/alias matching, not an AI model or an ATS
  score. Recommendations are heuristic checks over extracted text.
- History and deletion endpoints exist and are scoped to the authenticated user.
- The current Dashboard still contains placeholder navigation links for History
  and Settings; history API behavior does not mean the UI feature is integrated.
- Scanned/image-only PDFs may not contain extractable text.

## Known limitations and follow-up

- The two moderate dependency audit findings remain unresolved. Do not apply the
  suggested force update without reviewing its nodemon downgrade and impact.
- Helmet headers and authentication rate limiting are absent in the current
  checked-out source and should be implemented before a production deployment.
- No automated backend integration tests or isolated test database are
  configured. The registration, login, JWT, extraction, MongoDB, ownership and
  delete cases above need to be exercised manually in a safe test environment.
- No environment variable values or credentials are included in this report.

## Final Post-Merge Verification

Date: December 22, 2026

| Test | Result |
|---|---|
| Frontend production build | Passed |
| Frontend lint | Passed — 0 warnings and 0 errors |
| Backend production dependency audit | Passed — 0 known vulnerabilities reported |
| Environment file exclusion | Passed |
| node_modules exclusion | Passed |
| Environment configuration template | Available |

The frontend build completed successfully in 841 ms.

The History and Security development branches were integrated into the main branch.

The earlier development dependency audit reported two moderate vulnerabilities through nodemon. The production-only dependency audit reported zero vulnerabilities.

Live integration testing results must be recorded separately based on actual manual verification.

## Final Manual Integration Testing

The following workflows were manually verified after integrating the development branches.

| Test Case | Result |
|---|---|
| User registration | Passed |
| User login | Passed |
| Resume upload | Passed |
| Resume analysis | Passed |
| Skill matching | Passed |
| Resume recommendations | Passed |
| Analysis history | Passed |
| Analysis deletion | Passed |

The core application workflows were successfully verified by the developer.

Additional edge cases and comprehensive automated integration testing remain future improvements.