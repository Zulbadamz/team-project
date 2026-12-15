
# Static Testing Report

**Project:** Seattle Airport Shuttle – React Shuttle Store  
**Review Date:** December 11, 2026  
**Testing Method:** Static Code Inspection

## 1. Purpose

The purpose of this static testing review was to inspect the application's source code, identify potential defects, evaluate code quality, and document corrections without executing the application.

## 2. Source Files Reviewed

- App.js
- CartContext.js
- ProductStore.js
- Store.js
- Success.js
- Cancel.js
- Productcard.js
- CartProducts.js
- Navbar.js
- BookingBanner.js
- index.js
- index.css
- App.css
- Store.css
- setupTests.js
- package.json

## 3. Verified Corrections

The following six corrections were verified:

1. Removed the unused `productsArray` import in CartContext.js.
2. Replaced `.map()` with `.forEach()` in `getTotalCost()`.
3. Replaced loose inequality (`!=`) with strict inequality (`!==`).
4. Replaced loose equality (`==`) with strict equality (`===`).
5. Corrected the diagnostic message in ProductStore.js.
6. Corrected the spelling of "Medium" in the product title.

## 4. Additional Findings

The review log documents these additional issues for final disposition:

- Array index used as a React key in Store.js.
- Productcard button label may not accurately describe its action.
- Unnecessary quotation marks in the Success.js confirmation message.
- Cancel.js component returns no content.
- Product lookup may require additional handling for invalid product IDs.

These findings should remain open unless their corrections are independently verified.

## 5. Configuration and Styling Review

The review included:

- React application initialization and rendering.
- Routing configuration.
- CSS styling and layout.
- React Testing Library setup.
- Package dependencies and scripts.
- Application configuration.

No additional confirmed syntax defects were recorded in these inspections.

## 6. Testing Limitations

This assignment documents static source-code inspection. It does not represent a complete runtime or functional test.

The application workflows, user interactions, and external integrations were not fully tested as part of this review.

Supporting screenshots were not included.

## 7. Conclusion

The static testing review identified code-quality concerns and potential functional defects. Six corrections were verified in CartContext.js and ProductStore.js.

Additional findings remain documented in the static testing review log for consideration and resolution.

The completed review log, checklist, and this report provide the documentation for the static testing review.

## 8. Supporting Documentation

- static-testing-checklist.md
- static-testing-review-log.md
- static-testing-evidence/



