# Nova: open risk ranking (Week 10 Day 5)

From the STRIDE threat model in `nova.json` (9 open threats).
Score = Likelihood (1–3) × Impact (1–3).

**Likelihood:** 3 = anyone on the internet, no secret · 2 = some effort / easy tools · 1 = needs a secret, insider or bad luck
**Impact:** 3 = data leak, DB loss or real money · 2 = limited money/privacy harm, can't investigate · 1 = annoyance / downtime only

| #   | Threat                                     | STRIDE | L   | I   | Score | Why (one line)                                                               |
| --- | ------------------------------------------ | ------ | --- | --- | ----- | ---------------------------------------------------------------------------- |
| 1   | No audit trail for tool approvals          | R      | 3   | 2   | 6     | any user can abuse this and the harm it does is not proper invetigation      |
| 2   | Security events not logged                 | R      | 3   | 2   | 6     | same reasons as audit trail                                                  |
| 3 | Logged-out IP rotation bypasses limits | D | 2 | 2 | 4 | Needs proxies/botnet (easy to buy); burns real money, and hitting the spend limit takes Nova down for everyone |
| 4   | Questions and docs sent to Anthropic       | I      | 2   | 3   | 6     | i trust anthrpic but it can also leak and if it does our docs gets exposed   |
| 5   | LLM provider outage                        | D      | 2   | 1   | 2     | Happens sometimes, but nothing leaks or is lost                              |
| 6   | Questions sent to Voyage                   | I      | 2   | 1   | 2     | no data loss here but users questions gets leaked which can important        |
| 7 | `usage` table keeps IPs forever | I | 1 | 2 | 2 | IPs are personal data (DPDP Act / GDPR): retention is a compliance issue, not storage |
| 8   | `DATABASE_URL` leak gives full DB access   | I      | 1   | 3   | 3     | any attacker will need luck to get this but it can do most damage            |
| 9 | MCP server uses the full-privilege DB role | E | 1 | 3 | 3 | Attacker must abuse the MCP server first, but then has full DB rights; 10-minute fix (read-only role) |

## Top 3 (fix first)

| Rank | Threat | Fix | Roadmap week |
| ---- | ------ | --- | ------------ |
| 1 | #1 + #2: no audit trail / security events not logged (6) | Security log per event + durable approval audit log in Postgres | Week 13 (gateway security log) |
| 2 | #4: questions + docs sent to Anthropic (6) | Mask PII in the gateway before the LLM call | Week 11 (PII scrubbing) |
| 3 | #3: logged-out IP rotation (4) | Global logged-out budget + durable rate limiter in the gateway | Gateway, Weeks 12–13 |

**Quick win (cheap fix, do anytime):** #9 read-only Postgres role for the MCP server (+ least-privilege roles lowers #8 impact).

**Debated and kept (Dec 21):** #8 L1 (the screenshot leak was a one-off mistake). #6 lower than #4 (Voyage gets only the question at chat time, not the docs).
