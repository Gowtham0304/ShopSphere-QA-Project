# ShopSphere – Regression Execution Report

## 1. Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 31 |
| Passed | 31 |
| Failed | 0 |
| Pass Percentage | 100% |
| Execution Status | Completed |
| Browser | Chromium |
| Automation Tool | Playwright |

## 2. Module-wise Execution

| Module | Total | Passed | Failed |
|---|---:|---:|---:|
| Signup | 12 | 12 | 0 |
| Login | 19 | 19 | 0 |
| **Total** | **31** | **31** | **0** |

## 3. Failed Test Cases

No failed test cases.

## 4. Defect Summary

No open Jira defects.

Related Jira defects for Signup and Login have been closed following retesting.

## 5. Conclusion

Manual testing and Playwright automation were completed successfully for Signup and Login modules using Chromium.

A total of 31 test cases were executed. 31 passed and 0 failed.

Signup: 12 of 12 passed. Login: 19 of 19 passed.

Related Jira defects have been closed after login retesting and successful Signup and Login automation.

**Final Status: Regression Execution Completed – No Failed Test Cases.**

## 6. Historical Execution Record

### Previous Execution

| Metric | Result |
|---|---:|
| Total Test Cases | 31 |
| Passed | 23 |
| Failed | 8 |
| Pass Percentage | 74.19% |

| Module | Total | Passed | Failed |
|---|---:|---:|---:|
| Signup | 12 | 12 | 0 |
| Login | 19 | 15 | 4 |
| **Total** | **31** | **23** | **8** |

The previous execution identified Signup and Login issues tracked in Jira references SHOPQA-1 and SHOPQA-3.

Failed Signup test cases:
- TC-SIGNUP-001 – Successful registration redirects to Collection instead of Login.
- TC-SIGNUP-010 – Registration success message is not displayed.
- TC-SIGNUP-011 – User is redirected to Collection instead of Login.
- TC-SIGNUP-012 – User is automatically authenticated instead of requiring manual login.

Failed Login test cases:
- TC-LGN-005 – Invalid credentials feedback message mismatch.
- TC-LGN-006 – Invalid credentials feedback message mismatch.
- TC-LGN-007 – Invalid credentials feedback message mismatch.
- TC-LGN-012 – Invalid credentials feedback message mismatch.

The previous execution recorded 3 unique Signup issues and 1 unique Login issue, for a total of 4 unique issues. Multiple failed test cases were associated with the same underlying defect, and no duplicate Jira bugs were created.