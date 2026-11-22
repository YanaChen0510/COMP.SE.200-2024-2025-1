# COMP.SE.200 Software Testing – Group 16

[![Coverage Status](https://coveralls.io/repos/github/YanaChen0510/COMP.SE.200-2024-2025-1/badge.svg?branch=main)](https://coveralls.io/github/YanaChen0510/COMP.SE.200-2024-2025-1?branch=main)

Unit tests for the utility library of an e-commerce store, made for Part 2 of the course assignment.
We test the 10 library files that we chose in our Part 1 test plan.

**Team:** Yaqin Chen (154057174) and Hasini Athukorale (153670251)

> **License note from the course template:** the folder `src` contains a separate license file.
> It must **NOT** be removed or changed. Removing it breaks the terms of the software under test.

---

## 1. Run the tests locally

You need Git and Node.js 22 or newer.

```bash
git clone https://github.com/YanaChen0510/COMP.SE.200-2024-2025-1.git
cd COMP.SE.200-2024-2025-1
npm ci                # install the exact tool versions
npm test              # run all tests
npm run coverage      # run tests and measure coverage
npm run report        # make an HTML test report
```

| Output | Where |
|---|---|
| Test results | Terminal |
| Coverage summary | Terminal |
| Coverage HTML report | `coverage/index.html` |
| Coverage file for Coveralls | `coverage/lcov.info` |
| Test HTML report | `reports/mochawesome/mochawesome.html` |

Coverage counts only our 10 files. The folder `src/.internal` is not tested and not counted.

---

## 2. Who does what

Each of us owns our own files from start to end: we write the tests, run them and open GitHub Issues for the bugs we find.

| | Yaqin | Hasini |
|---|---|---|
| Planned function (our own tests + AI tests) | `chunk` | `clamp` |
| Other files | `add`, `reduce`, `map`, `filter` | `toNumber`, `isEmpty`, `divide`, `ceil` |
| Setup | GitHub Actions, Coveralls, badge | Issue template, labels, issue summary table |
| Bonus (optional) | Isolated tests with stubs for `chunk` | – |
| Report | CI pipeline, how to run tests, changes from the plan, coverage | Findings, library quality, quality gates, AI and testing |
| Together | Compare our own tests with the AI tests, cover page, introduction, references, appendix | |
| Alone, no AI | Own feedback and learning reflection | Own feedback and learning reflection |

**Submit:** 8 Dec (deadline 8 Dec).

---

## 3. Folder and file rules

```
src/                    library under test (do not change)
src/.internal/          assumed to work, not tested
test/<file>.test.js     one test file per library file, e.g. test/clamp.test.js
.github/workflows/      CI pipeline
.github/ISSUE_TEMPLATE/ bug report template
```

- Only edit **your own** test files.
- Only **Yaqin** edits `package.json`, `.c8rc.json`, `.mocharc.json` and `.github/workflows/ci.yml`. Ask her if you need a change.
- Do not change files in `src`. If a change is ever needed, add a comment in the code that explains what was changed and why.

---

## 4. Test name rules

**Test suite (`describe`)**: `<file>.js – <type of tests>`

| Type | Example |
|---|---|
| Our planned tests from Part 1 | `describe('clamp.js – self-designed tests (Part 1 plan, Appendix E)', …)` |
| AI tests | `describe('clamp.js – AI-generated tests (Copilot)', …)` |
| Normal unit tests | `describe('toNumber.js – unit tests', …)` |
| Isolated tests with stubs | `describe('chunk.js – isolated tests (stubbed dependencies)', …)` |

**Test case (`it`)**: `<ID>: <what it checks>`

```js
it('CL-04: returns the lower limit when the quantity is below it', () => { ... })
```

**ID prefixes**

| File | ID | File | ID |
|---|---|---|---|
| chunk | `CH-01` | toNumber | `TN-01` |
| chunk, AI | `CH-AI-01` | isEmpty | `IE-01` |
| clamp | `CL-01` | divide | `DI-01` |
| clamp, AI | `CL-AI-01` | ceil | `CE-01` |
| add | `AD-01` | reduce | `RE-01` |
| map | `MA-01` | filter | `FI-01` |

- One test checks one thing.
- Tests do not share state and can run in any order.
- When a test finds a bug, add the issue number at the end of its name: `'CH-01: splits the code comment example into pairs (#3)'`

---

## 5. Expected results

- Expected results come from the **code comment and its `@example`**, then the lodash documentation, then our store scenarios in the test plan.
- Never take an expected result from running the code.
- **Never change an expected result just to make a test pass.** If a test fails because of the library, keep the test and open an issue.
- Never skip or delete a failing test to make CI green.

---

## 6. Git workflow

```bash
git pull                              # always first
# write tests
npm test                              # check before you push
git add test/clamp.test.js            # add only your own files
git commit                            # opens the commit template
git push
```

- Push small commits often. Do not wait until the end.
- If `git pull` shows a conflict, stop and tell the other person.

---

## 7. Commit message template

Turn on the template once on your computer:

```bash
git config commit.template .gitmessage
```

After this, `git commit` opens the template below. Write your message in the first lines and leave the `#` lines as they are, Git removes them.

**Format**

```
<type>(<file>): <short summary>

<details: what and why>

Refs: #<issue number>
```

**Types**

| Type | Use it for |
|---|---|
| `test` | New or changed tests |
| `ci` | GitHub Actions or Coveralls |
| `config` | `package.json`, `.c8rc.json`, `.mocharc.json` |
| `docs` | README, issue template, report material |
| `fix` | Fix a mistake in our own tests (not in `src`) |

**Examples**

```
test(clamp): add self-designed tests CL-01 to CL-09
test(chunk): add AI-generated tests from Copilot
test(filter): check callback arguments with testdouble
ci: send coverage to Coveralls even when tests fail
docs(readme): add test name rules
```

Rules: summary under 60 characters, starts with a lowercase verb, no full stop at the end.

---

## 8. Bug reports (GitHub Issues)

- One issue for one bug. Use the template **Bug report**.
- Title: `<file>: <what goes wrong>`, for example `chunk: returns only the last chunk`
- Write the test name, the input, the expected result and the actual result.
- Labels: one **severity** (`Critical`, `Major`, `Minor`, `Trivial`), one **priority** (`P1` to `P4`) and the file, e.g. `file:chunk.js`
- Say which store scenario the bug affects (S1, S2 or S3).
- The person who owns the file opens the issue. Hasini keeps the summary table.

| Severity | Meaning |
|---|---|
| Critical | Wrong money, lost data or a crash in a main scenario |
| Major | Wrong result in a main function, no easy workaround |
| Minor | Wrong result only with rare input, or a workaround exists |
| Trivial | Cosmetic, or the comment does not match the code |

| Priority | Meaning |
|---|---|
| P1 | Fix before the library is used |
| P2 | Fix before release |
| P3 | Fix when there is time |
| P4 | Fix maybe never |

---

## 9. AI tests

- `chunk` and `clamp` get one extra test suite made with AI (Copilot with TUNI login).
- Both of us use **the same prompt** so we can compare the results fairly.
- Save in our shared document: every prompt, the raw AI output, what we changed and why, and how long it took.
- Put the AI tests in their own `describe` block (see section 4).
- Our self-designed tests are written **without AI**.
- Any other AI use must also be written down for the AI section of the report.

---

## 10. Security

**Never put tokens, passwords or keys in this repository.** Coveralls uses the `GITHUB_TOKEN` of the workflow run, so no secret is needed.
