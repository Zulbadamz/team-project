# Final Test Summary Report

## Seattle Airport Shuttle Fullstack Application

**Course:** Software Testing  
**Assignment:** Final Project  
**Team Members:** Zulbadam Batdelger and Willam Anderson  
**Report Date:** December 14, 2026

---

## 1. Executive Summary

The purpose of this Software Testing Final Project was to evaluate the functionality, reliability, maintainability, and overall quality of the existing Seattle Airport Shuttle Fullstack application.

The team applied test planning, static testing, black-box testing, white-box testing, defect management, and AI-assisted testing techniques.

White-box testing identified two backend checkout validation defects. Both defects were corrected and successfully retested. The automated test pass rate improved from 71.43% to 100%.

Black-box testing verified nine storefront products and confirmed successful shopping cart operations.

Static testing reviewed 16 source-code, styling, testing, and configuration files. Six source-code corrections were verified, while additional findings remain open.

The defect management process documented two formal frontend defect reports that remain open.

Three focused AI-assisted testing activities were completed and evaluated against actual testing evidence.

## 2. Application Overview

The Seattle Airport Shuttle application is an existing fullstack web application that provides information about airport transportation services and includes an online storefront and checkout system.

### Technologies

- HTML
- CSS
- JavaScript
- React
- Node.js
- Express
- PHP
- Stripe

### Original Application Repository

https://github.com/sstar691969/seattle-airport-shuttle-fullstack

### Shared Testing Repository

https://github.com/Zulbadamz/team-project

## 3. Testing Objectives

The primary testing objectives were to:

- Verify the application's main functionality.
- Identify software defects and reliability issues.
- Evaluate storefront and shopping cart operations.
- Verify checkout processing and payment response routes.
- Evaluate internal code execution using white-box testing.
- Measure statement, branch, function, and line coverage.
- Identify source-code quality and maintainability issues.
- Document, correct, and retest defects where appropriate.
- Use AI-assisted testing to improve testing analysis.
- Evaluate the overall quality of the application.

## 4. Testing Scope

### In Scope

- Website navigation and functionality.
- Product information and pricing.
- Shopping cart operations.
- Checkout request processing.
- Payment success and cancellation routes.
- Item and quantity processing.
- Input validation and error handling.
- Static source-code inspection.
- Black-box testing.
- White-box testing.
- Defect management.
- AI-assisted testing.

### Out of Scope

- Real financial transactions.
- Production deployment testing.
- Large-scale performance and load testing.
- Comprehensive security and penetration testing.
- Internal implementation of third-party Stripe services.

## 5. Test Environment and Tools

| Component | Technology or Tool |
|---|---|
| Development environment | Visual Studio Code |
| Backend runtime | Node.js |
| Backend framework | Express |
| Frontend | React, HTML, CSS, JavaScript |
| Automated testing | Jest |
| HTTP testing | Supertest |
| Code coverage | Jest Coverage |
| Browser testing | Google Chrome |
| Static analysis references | ESLint and TypeScript diagnostics |
| Version control | Git and GitHub |
| AI assistance | ChatGPT |
| Payment testing | Mocked Stripe API |

Testing was conducted in a local development environment. Stripe was mocked during automated testing to prevent real financial transactions.

## 6. Team Contributions

| Testing Activity | Responsible Member |
|---|---|
| Test Planning | Zulbadam Batdelger |
| Static Testing | Willam Anderson |
| Black-Box Testing | Willam Anderson |
| White-Box Testing | Zulbadam Batdelger |
| Automated Test Development | Zulbadam Batdelger |
| Code Coverage Analysis | Zulbadam Batdelger |
| Defect Management | Willam Anderson |
| AI-Assisted Testing | Zulbadam Batdelger |
| Final Test Reporting | Both Members |
| Presentation and Demonstration | Both Members |

Both team members contributed testing documentation and participated in preparing the overall project assessment.

## 7. Overall Test Execution Summary

| Testing Type | Planned | Passed | Failed | Not Testable |
|---|---:|---:|---:|---:|
| White-Box Testing | 7 | 7 | 0 | 0 |
| Black-Box Testing | 7 | 6 | 0 | 1 |
| Total | 14 | 13 | 0 | 1 |

### Overall Results

- Total planned test scenarios: 14
- Executable test scenarios: 13
- Passed test scenarios: 13
- Final failed test scenarios: 0
- Not-testable scenarios: 1
- Planned test pass percentage: 92.86%
- Pass rate among executable tests: 100%

Static inspection findings and AI-assisted testing activities are reported separately and are not included in the functional test execution totals.

## 8. Static Testing Results

**Responsible Member:** Willam Anderson  
**Review Date:** December 11, 2026  
**Testing Method:** Static Code Inspection

Static testing was performed to identify potential defects, maintainability issues, coding inconsistencies, and configuration problems without executing the application.

### 8.1 Source Files Reviewed

The following 16 files were reviewed:

1. App.js
2. CartContext.js
3. ProductStore.js
4. Store.js
5. Success.js
6. Cancel.js
7. Productcard.js
8. CartProducts.js
9. Navbar.js
10. BookingBanner.js
11. index.js
12. index.css
13. App.css
14. Store.css
15. setupTests.js
16. package.json

### 8.2 Verified Corrections

Six corrections were verified through source-code inspection.

| Finding | Source File | Correction | Status |
|---|---|---|---|
| Unused import | CartContext.js | Removed unused productsArray import | Corrected |
| Incorrect array method | CartContext.js | Replaced .map() with .forEach() in getTotalCost() | Corrected |
| Loose inequality | CartContext.js | Replaced != with !== | Corrected |
| Loose equality | CartContext.js | Replaced == with === | Corrected |
| Incorrect diagnostic message | ProductStore.js | Corrected the product lookup message | Corrected |
| Product title spelling | ProductStore.js | Changed Meduim to Medium | Corrected |

These corrections addressed code quality, maintainability, equality comparisons, diagnostic accuracy, and product data consistency.

The corrections were verified through static inspection rather than runtime regression testing.

### 8.3 Remaining Static Findings

| Finding | Location | Recommended Action | Status |
|---|---|---|---|
| Array index used as React key | Store.js | Use product.id as the key | Open |
| Inaccurate button label | Productcard.js | Change label to Remove from Cart | Open |
| Unnecessary quotation marks | Success.js | Remove unnecessary quotation marks | Open |
| Component returns no content | Cancel.js | Return JSX with cancellation information | Open |
| Invalid product lookup handling | ProductStore.js | Review and improve invalid ID handling | Open |

The Success.js and Cancel.js findings are also included in the formal defect management report. They are not counted as additional unique defects.

### 8.4 Automated Static Analysis References

The static review log referenced the following automated diagnostic rules:

| Diagnostic | Purpose |
|---|---|
| ESLint no-unused-vars | Detect unused variables and imports |
| ESLint array-callback-return | Detect array callbacks without expected return values |
| ESLint eqeqeq | Identify loose equality comparisons |
| TypeScript TS6133 | Identify declared but unused variables |

The project configuration was also reviewed for React ESLint rules.

The supplied static testing documentation identifies these diagnostic rules and associated corrections. However, a complete automated static analysis execution log was not supplied for this final report.

### 8.5 Static Testing Conclusion

The static review covered 16 files and verified six corrections.

Five additional findings remain open or require further verification.

No additional confirmed syntax defects were recorded during the configuration and styling inspections.

Static testing improved the reviewed source-code quality, but runtime verification of the corrections and complete automated analysis evidence remain limitations.

## 9. Black-Box Testing Results

**Responsible Member:** Willam Anderson

Black-box testing evaluated the storefront from the customer's perspective without relying on the internal implementation of the application.

### 9.1 Product Verification — BS-001

| Product | Expected Price | Observed Price | Result |
|---|---:|---:|---|
| 12 passenger shuttle Sprinter | $25 | $25 | PASS |
| 6 passenger shuttle Ford Flex | $25 | $25 | PASS |
| 15 passenger shuttle Sprinter | $25 | $25 | PASS |
| 35–40 passenger shuttle Tour bus | $25 | $25 | PASS |
| Tourist Mens XL t-shirts | $25 | $25 | PASS |
| Tourist Mens Large t-shirts | $25 | $25 | PASS |
| Tourist Mens medium t-shirts | $25 | $25 | PASS |
| Tourist Womens Large t-shirts | $25 | $25 | PASS |
| Tourist Womens Medium t-shirts | $25 | $25 | PASS |

All nine products were successfully displayed with their respective prices.

These product verifications are individual checks within BS-001 and are not counted as nine independent test scenarios.

### 9.2 Shopping Cart Testing

| Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|
| Add products to cart | Selected products are added | Products successfully added | PASS |
| Verify cart contents | Selected products appear in cart | Selected products appeared | PASS |
| Increase cart quantity | Quantity increases correctly | Quantity increased to 25 | PASS |
| Delete products | Products are removed | Products successfully deleted | PASS |

The reported shopping cart operations were successfully performed through the storefront interface.

### 9.3 Unavailable Product — BS-006

**Expected Result:** The application responds appropriately when an unavailable or invalid product is selected.

**Actual Result:** The scenario could not be performed through the current user interface.

The storefront displays a predefined list of available products and does not provide a customer-facing option to select an unavailable product or enter an invalid product ID.

**Final Status:** NOT TESTABLE.

This scenario was documented as a testing limitation rather than incorrectly classified as passed or failed.

### 9.4 Black-Box Testing Summary

- Planned test scenarios: 7
- Passed: 6
- Failed: 0
- Not testable: 1
- Products verified: 9
- Pass rate among executable tests: 100%

One visual issue was also reported during black-box testing. Its exact details and relationship to the static findings require confirmation.

The complete black-box test design artifacts, individual test identifiers, and classifications for at least two testing techniques should be retained in the supporting black-box documentation.

### 9.5 Black-Box Testing Conclusion

The reported black-box results confirmed that the tested product displays, pricing, and shopping cart operations worked successfully.

Unavailable product handling remains unverified through the current storefront interface.

## 10. White-Box Testing Results

**Responsible Member:** Zulbadam Batdelger

White-box testing evaluated the internal logic and execution paths of the root-level server.js file.

Jest and Supertest were used to implement seven automated backend test cases.

### 10.1 Testing Techniques

**Statement Testing**

Verified executable statements associated with payment responses, checkout processing, item mapping, Stripe session creation, and validation errors.

**Branch Testing**

Verified different decision outcomes using valid, empty, and missing checkout items.

**Loop Testing**

Evaluated item processing with zero, one, and multiple items. The initial empty cart produced zero loop iterations. After correction, empty carts were rejected before reaching the loop.

**Error-Path Testing**

Evaluated empty checkout requests, missing items, and simulated Stripe service failures.

### 10.2 Automated Test Results

| Test ID | Description | Expected HTTP | Initial HTTP | Final HTTP | Final Status |
|---|---|---:|---:|---:|---|
| WB-01 | Payment success route | 200 | 200 | 200 | PASS |
| WB-02 | Payment cancellation route | 200 | 200 | 200 | PASS |
| WB-03 | Checkout with one item | 200 | 200 | 200 | PASS |
| WB-04 | Checkout with multiple items | 200 | 200 | 200 | PASS |
| WB-05 | Empty checkout cart | 400 | 200 | 400 | PASS |
| WB-06 | Missing checkout items | 400 | 500 | 400 | PASS |
| WB-07 | Simulated Stripe failure | 500 | 500 | 500 | PASS |

### 10.3 Initial and Final Results

| Metric | Initial | Final |
|---|---:|---:|
| Total Tests | 7 | 7 |
| Passed | 5 | 7 |
| Failed | 2 | 0 |
| Pass Rate | 71.43% | 100% |
| Execution Time | 0.342 seconds | 0.307 seconds |

The initial test execution identified two checkout validation defects.

After correcting the validation logic, all seven automated tests passed.

The remaining five tests continued to pass, indicating that no regressions were detected within the selected automated test suite.

## 11. Code Coverage Analysis

Code coverage was measured using Jest Coverage for the root-level server.js file.

### 11.1 Coverage Comparison

| Coverage Metric | Initial | Final | Improvement |
|---|---:|---:|---:|
| Statement | 91.66% | 92.30% | +0.64 pp |
| Branch | 50.00% | 83.33% | +33.33 pp |
| Function | 80.00% | 80.00% | No change |
| Line | 95.65% | 96.00% | +0.35 pp |

### 11.2 Final Coverage Details

| Metric | Covered | Percentage |
|---|---|---:|
| Statements | 24/26 | 92.3% |
| Branches | 5/6 | 83.33% |
| Functions | 4/5 | 80% |
| Lines | 24/25 | 96% |

Final uncovered line: 109.

### 11.3 Coverage Target Evaluation

| Metric | Proposed Target | Actual Result | Status |
|---|---:|---:|---|
| Statement coverage | 80% | 92.3% | Achieved |
| Branch coverage | 80% | 83.33% | Achieved |

Both proposed coverage targets were exceeded.

Branch coverage demonstrated the largest improvement after introducing and testing checkout input validation.

The initial and final coverage reports represent different versions of the source code, meaning the total number of executable statements and branches also changed.

Coverage applies only to server.js and does not represent the entire fullstack application.

## 12. Defect Management

**Responsible Member:** Willam Anderson

The defect management process documented frontend defects discovered through static source-code inspection.

Two additional backend defects were discovered and corrected during white-box testing.

### 12.1 Formal Frontend Defect Reports

#### DEF-001 — Cancel Page Returns No Content

- Location: src/pages/Cancel.js
- Related activity: Static code inspection
- Severity: Medium
- Priority: High
- Status: Open

**Expected Result:** The cancellation page should display a cancellation message and appropriate navigation back to the store.

**Inspection Finding:** The component does not return JSX content, indicating that the cancellation page may appear blank.

**Recommended Correction:** Return JSX containing cancellation information and navigation back to the store.

**Verification Status:** Runtime testing and correction verification have not been performed.

#### DEF-002 — Confirmation Message Has Incorrect Formatting

- Location: src/pages/Success.js
- Related activity: Static code inspection
- Severity: Low
- Priority: Medium
- Status: Open

**Expected Result:** The page should display the confirmation message without unnecessary quotation marks.

**Inspection Finding:** The JSX confirmation message contains unnecessary quotation marks.

**Recommended Correction:** Remove the unnecessary quotation marks from the JSX text.

**Verification Status:** Runtime testing and correction verification have not been performed.

### 12.2 Backend Defects Discovered During White-Box Testing

#### WB-05 — Empty Checkout Cart Accepted

- Location: server.js, POST /checkout
- Related test: WB-05
- Suggested severity: Medium
- Expected result: HTTP 400 Bad Request
- Initial actual result: HTTP 200 OK
- Final actual result: HTTP 400 Bad Request
- Status: Corrected and successfully retested

The original implementation did not validate whether the items array was empty before processing checkout.

#### WB-06 — Missing Checkout Items Causes Server Error

- Location: server.js, POST /checkout
- Related test: WB-06
- Suggested severity: Medium
- Expected result: HTTP 400 Bad Request
- Initial actual result: HTTP 500 Internal Server Error
- Final actual result: HTTP 400 Bad Request
- Status: Corrected and successfully retested

The original implementation attempted to execute items.forEach() when items was undefined.

### 12.3 Backend Defect Correction

The following validation condition was added to server.js:

```javascript
const items = req.body.items;

if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
        error: "Cart must contain at least one item."
    });
}

let lineItems = [];
```

The correction verifies that checkout items are provided as a nonempty array.

Invalid requests are rejected before attempting to create a Stripe checkout session.

Both previously failing tests passed after the correction.

### 12.4 Consolidated Defect Summary

| Reference | Description | Severity | Status |
|---|---|---|---|
| DEF-001 | Cancel page returns no content | Medium | Open |
| DEF-002 | Incorrect confirmation message formatting | Low | Open |
| WB-05 | Empty checkout cart accepted | Medium, suggested | Fixed and retested |
| WB-06 | Missing items causes server error | Medium, suggested | Fixed and retested |

### 12.5 Defect Summary Results

- Formal frontend defect reports: 2
- Backend defects identified: 2
- Combined distinct defects summarized: 4
- Backend defects corrected and retested: 2
- Formal frontend defects remaining open: 2

Other static code-quality findings are tracked separately.

The open frontend defects should not be considered resolved until corrections are implemented and verified.

## 13. AI-Assisted Testing

**Responsible Member:** Zulbadam Batdelger  
**AI Tool:** ChatGPT

Three focused AI-assisted testing activities were completed.

### 13.1 AI-01 — Test Plan Review

AI was used to evaluate testing objectives, risks, scope, entry and exit criteria, and coverage targets.

Accepted recommendations included:

- Empty and missing checkout item testing.
- Single-item and multiple-item checkout testing.
- Stripe mocking.
- Simulated Stripe service failures.
- Measurable coverage targets.
- Defect retesting and preservation of testing evidence.

Additional item validation and frontend automated testing were deferred.

### 13.2 AI-02 — White-Box Test Review

AI reviewed server.js and the seven automated Jest and Supertest test cases.

The review evaluated:

- Statement testing.
- Branch testing.
- Loop testing.
- Error-path testing.
- Stripe mocking.
- Regression testing.

All seven automated tests were retained.

Remaining limitations included individual item validation, uncovered server startup code, and additional Stripe error-handling assertions.

### 13.3 AI-03 — Code Coverage Analysis

AI analyzed the initial and final Jest coverage results.

The analysis helped explain:

- The 33.33 percentage-point increase in branch coverage.
- The unchanged function coverage.
- Remaining uncovered code.
- Achievement of both proposed coverage targets.
- Limitations of the selected testing scope.

### 13.4 Responsible AI Use

AI recommendations were reviewed against the existing source code, automated tests, and actual testing evidence.

AI was used as a supporting tool rather than a replacement for human testing and judgment.

No test results or coverage percentages were fabricated.

No additional tests were executed during the AI review activities.

The complete prompts, context, recommendations, accepted and deferred decisions, and verification evidence are documented in the separate AI-Assisted Testing Report.

## 14. Test Plan Exit Criteria Evaluation

| Exit Criterion | Actual Result | Status |
|---|---|---|
| Manual static testing documented | 16 files reviewed | Met |
| Automated static testing documented | Diagnostic rules referenced; full execution output not supplied | Partial |
| At least six black-box tests executed | Six reported passed | Met |
| At least two black-box techniques applied | Technique classifications require confirmation | Pending verification |
| At least four automated white-box tests | Seven executed | Met |
| Statement testing documented | Completed | Met |
| Branch testing documented | Completed | Met |
| Applicable loop testing documented | Completed | Met |
| Code coverage report generated | Jest coverage report generated | Met |
| At least 80% statement coverage | 92.3% | Met |
| At least 80% branch coverage | 83.33% | Met |
| At least two defect reports | DEF-001 and DEF-002 documented | Met, environment details should be added |
| Three focused AI activities | Three completed | Met |
| Defect corrections retested | Two backend defects successfully retested | Met for backend corrections |
| Unresolved findings documented | Open frontend defects and limitations documented | Met |
| Both partners contribute commits and PRs | Shared repository history requires confirmation | Pending verification |
| Presentation and demonstration | Materials being finalized | In progress |

The reported white-box testing objectives and coverage targets were achieved.

Full project completion remains dependent on the remaining evidence and presentation requirements.

## 15. Risk Evaluation

| Risk | Mitigation or Outcome |
|---|---|
| Accidental real payment processing | Stripe API mocked during automated testing |
| Invalid checkout input | Negative test scenarios identified and verified two backend corrections |
| Incomplete code coverage | Both proposed coverage targets exceeded |
| Incorrect AI recommendations | Recommendations reviewed against actual evidence |
| Unavailable product handling | Documented as not testable through the current interface |
| Frontend code-quality issues | Six static corrections verified; remaining findings documented |
| Git merge conflicts | Separate branches and pull requests used as the planned approach |
| Limited project time | Testing prioritized selected application functionality |

## 16. Testing Limitations

The following limitations were identified:

- Code coverage applies only to server.js.
- Real Stripe payment transactions were not tested.
- Frontend automated testing was outside the selected white-box testing scope.
- Individual checkout item IDs and quantities were not fully validated.
- The direct server startup path was not exercised by the automated tests.
- Unavailable product handling could not be tested through the current storefront interface.
- Static testing corrections were verified through source-code inspection rather than runtime testing.
- Complete automated static analysis output was not supplied.
- Two formal frontend defects remain open.
- Additional static code-quality findings remain unresolved.
- The reported black-box visual issue requires further clarification.
- Complete black-box technique classifications require confirmation.
- Performance, production deployment, and comprehensive security testing were outside the project scope.

High code coverage and successful test results do not guarantee that the entire application is defect-free.

## 17. Final Quality Assessment

The Seattle Airport Shuttle Fullstack application demonstrated measurable improvements in the selected backend functionality and source-code quality following structured software testing.

White-box testing identified two checkout validation defects. Both defects were corrected and successfully retested.

The automated test pass rate improved from 71.43% to 100%, while branch coverage increased from 50% to 83.33%.

Black-box testing verified nine storefront products and confirmed successful shopping cart additions, quantity changes, and deletions.

Static testing reviewed 16 files and verified six source-code corrections.

AI-assisted testing supported test planning, white-box test evaluation, and code coverage analysis.

However, two formal frontend defects remain open, unavailable product handling remains unverified, and additional static findings require further attention.

The successful backend payment cancellation and success route tests do not establish that the corresponding React frontend pages are correct. These are different application components.

### Final Assessment

The tested backend and storefront functionality demonstrated satisfactory results within the selected testing scope.

The application has improved reliability and code quality, but it should not be considered fully verified or production-ready based solely on the completed testing activities.

Further frontend verification, defect correction, and supporting testing evidence are recommended.

## 18. Recommendations for Future Improvements

- Correct the Cancel.js component to display cancellation information.
- Correct the Success.js confirmation message formatting.
- Retest both frontend defects after correction.
- Replace array-index React keys with stable product identifiers.
- Improve shopping cart button labels.
- Improve invalid product lookup handling.
- Add validation for individual checkout item IDs and quantities.
- Expand automated frontend testing.
- Add API-level tests for unavailable or invalid products.
- Preserve complete automated static analysis execution logs.
- Increase function and branch coverage.
- Configure continuous integration for automated regression testing.
- Maintain defect tracking and testing documentation.

## 19. Supporting Documentation and Evidence

The following documentation supports this final report:

- Software Test Plan
- Static Testing Report
- Static Testing Checklist
- Static Testing Review Log
- Black-Box Testing Report
- White-Box Testing Report
- Automated Jest and Supertest test files
- Initial and final test execution results
- Initial and final coverage reports
- HTML coverage report
- Defect Management Report
- AI-Assisted Testing Report
- Presentation slides
- Partner contribution summary
- GitHub commits and pull requests

### GitHub Repository

https://github.com/Zulbadamz/team-project

### Original White-Box and AI-Assisted Testing Pull Request

https://github.com/Zulbadamz/seattle-airport-shuttle-fullstack/pull/1

## 20. Conclusion

The Software Testing Final Project demonstrated the application of multiple software testing techniques to an existing fullstack application.

The reported results include:

- 14 planned white-box and black-box test scenarios.
- 13 passed test scenarios.
- Zero final failed test scenarios.
- One not-testable scenario.
- Nine storefront products successfully verified.
- Sixteen files reviewed through static testing.
- Six static source-code corrections verified.
- Two backend defects corrected and successfully retested.
- Two formal frontend defects documented as open.
- Three focused AI-assisted testing activities completed.
- 92.3% statement coverage.
- 83.33% branch coverage.
- 80% function coverage.
- 96% line coverage.

Both proposed backend coverage targets were achieved.

The team documented testing activities, defects, corrections, results, limitations, and recommendations to support continued improvements in application quality and reliability.

The remaining open defects and evidence gaps are documented to ensure an accurate and transparent final assessment.