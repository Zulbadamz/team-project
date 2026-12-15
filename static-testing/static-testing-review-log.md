

### Review Log Entry – Unused Import
Field	Details
File	src/CartContext.js
Line	2
Issue	productsArray is imported but never used.
ESLint Rule	no-unused-vars
TypeScript Warning	TS6133
Classification	Unused import
Severity	Warning
Expected Result	All imported variables should be used when needed.
Actual Result	productsArray is declared but never read.
Recommended Fix	Remove productsArray from the import statement.



### Add this to your static testing review log
Finding 4 – Array callback return warning
Field	Details
File	src/CartContext.js
Location	getTotalCost()
Issue	.map() callback does not return a value.
ESLint Rule	array-callback-return
Classification	Incorrect array method usage
Severity	Warning
Recommended Fix	Replace .map() with .forEach().



### Static testing review log
Field	Details
Issue	Loose inequality operator
Location	deleteFromCart()
Original operator	!=
Corrected operator	!==
Recommended ESLint Rule	eqeqeq
Classification	Code quality / equality comparison
Severity	Warning, depending on ESLint configuration
Status	Corrected


### Step 2 – Add Review Log Entry 6
Field	Details
File	src/CartContext.js
Function	removeOneFromCart()
Issue	Loose equality operator (==)
ESLint Rule	eqeqeq
Correction	Use strict equality (===)
Status	Corrected


### Review log entry 7
Field	Details
File	src/ProductStore.js
Function	getProductData()
Issue	Incorrect console message
Classification	Incorrect diagnostic message
Recommended fix	Change "does exist" to "does not exist."
Status	Needs correction


### Review log entry 8
Field	Details
File	src/ProductStore.js
Issue	Spelling error
Original	Meduim
Corrected	Medium
Classification	Data quality / spelling
Status	Needs 


### Verification Summary — ProductStore.js (Entries 7–8)

| Entry | Finding | Status |
|---|---|---|
| 7 | Incorrect diagnostic message | Corrected |
| 8 | Product title spelling error | Corrected |

Verification performed by reviewing the current source code in src/ProductStore.js.

### Review log entry 9
Field	Details
File	src/pages/Store.js
Issue	Array index used as React key
Location	Product rendering (did not change)
Classification	React best practice
Recommended fix	Use product.id
Status	Needs correction


### Review log entry 11
Field	Details
File	Productcard.js
Function	Delete product button
Issue	Button label does not accurately describe its action
Classification	UI / functional consistency
Recommended fix	Change label to Remove from Cart
Status	Needs correction

### Review log entry 12
Static testing log entry
Field	Description
File	src/pages/Success.js
Issue	Unnecessary quotation marks in confirmation message
Severity	Low
Category	UI / Content
Recommendation	Remove quotation marks and standardize punctuation


### Review log entry 13
Static testing log entry
Field	Finding
File	src/pages/Cancel.js
Defect	Component returns no content
Severity	Medium
Category	Functional / UI
Expected result	Display a cancellation message
Actual result	Blank cancellation page
Recommendation	Return JSX with a cancellation message and store navigation


### Review log entry 14
Review results:
Check	Result
React imports	No obvious issue
ReactDOM root creation	Correct pattern
App rendering	Correct
React StrictMode	Correct
CSS import	Correct
Web vitals	Correctly invoked


### Review log entry 15
Review results:
Check	Result
Body margin reset	Correct
Font-family fallback list	Correct
Font smoothing	Correct
Code font-family	Correct
CSS syntax	No obvious errors


### Review log entry 16
Static review: App.css
Review results:
Check	Result
CSS syntax	No obvious errors
Text alignment	Valid
Logo styling	Valid
Reduced-motion media query	Valid
Header styling	Valid
Keyframe animation	Valid


### Review log entry 17
Static review: Store.css
Check	Result
CSS syntax	No obvious errors
Banner positioning	Valid
Image sizing	Valid
Overlay centering	Valid
Highlight box styling	Valid
Button font weight	Valid

### Review log entry 18
Review results:
- Correctly imports Jest DOM matchers.
- Supports assertions such as toBeInTheDocument().
- No obvious import or syntax problems.
- Comments accurately describe the library.

### Review log entry 19
Static review: package.json
Check	Result
React dependencies	Present
React Bootstrap	Present
React Testing Library	Present
Jest DOM	Present
Test script	Configured
Build script	Configured
ESLint configuration	React app rules included
Browser support	Configured

