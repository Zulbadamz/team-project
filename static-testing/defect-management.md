

# Defect Management

**Project:** Seattle Airport Shuttle – React Shuttle Store  
**Review Date:** December 11, 2026  
**Testing Type:** Static Code Inspection

## Defect 1: Cancel Page Does Not Display Content

- **Defect ID:** DEF-001
- **Title:** Cancel page returns no content
- **Location:** `src/pages/Cancel.js`
- **Severity:** Medium
- **Priority:** High
- **Status:** Open
- **Description:** The Cancel component does not return any JSX content. As a result, the cancellation page may appear blank when a user navigates to the `/cancel` route.
- **Steps to Reproduce:**
  1. Open the React Shuttle Store application.
  2. Navigate to the `/cancel` route.
  3. Observe the page.
- **Expected Result:** The page should display a cancellation message and provide appropriate navigation back to the store.
- **Actual Result:** The component returns no content, so the page displays blank.
- **Recommended Fix:** Return JSX containing a cancellation message and a link or button to return to the store.

## Defect 2: Success Page Contains Unnecessary Quotation Marks

- **Defect ID:** DEF-002
- **Title:** Confirmation message has incorrect formatting
- **Location:** `src/pages/Success.js`
- **Severity:** Low
- **Priority:** Medium
- **Status:** Open
- **Description:** The confirmation message contains unnecessary quotation marks in the JSX output.
- **Steps to Reproduce:**
  1. Open the React Shuttle Store application.
  2. Navigate to the `/success` route.
  3. Observe the confirmation message.
- **Expected Result:** The page should display: Thank you for your payment!
- **Actual Result:** The message includes unnecessary quotation marks.
- **Recommended Fix:** Remove the quotation marks from the JSX text.

## Defect Summary

| Defect ID | Description | Severity | Status |
|---|---|---|---|
| DEF-001 | Cancel page returns no content | Medium | Open |
| DEF-002 | Success message has unnecessary quotation marks | Low | Open |

## Testing Notes

These defects were identified through static source-code inspection. Runtime testing was not performed. The defects are documented as open because the recommended corrections have not been verified.
