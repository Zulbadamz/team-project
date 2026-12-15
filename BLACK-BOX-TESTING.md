

# Black-Box Testing Results — Seattle Shuttles Store

## Product Verification and Test Results

**Overall Testing Summary:** 9 products verified successfully; BS-006 was not testable through the current user interface.

| # | Test ID | Test Scenario / Product | Price | Result |
|---:|---|---|---:|---|
| 1 | BS-001 | 12 passenger shuttle Sprinter | $25 | PASS |
| 2 | BS-001 | 6 passenger shuttle Ford flex | $25 | PASS |
| 3 | BS-001 | 15 passenger shuttle Sprinter | $25 | PASS |
| 4 | BS-001 | 35 - 40 passenger shuttle Tour bus | $25 | PASS |
| 5 | BS-001 | Tourist Mens XL t-shirts | $25 | PASS |
| 6 | BS-001 | Tourist Mens Large t-shirts | $25 | PASS |
| 7 | BS-001 | Tourist Mens medium t-shirts | $25 | PASS |
| 8 | BS-001 | Tourist Womens Large t-shirts | $25 | PASS |
| 9 | BS-001 | Tourist Womens Meduim t-shirts | $25 | PASS |
| 10 | BS-006 | Handle an unavailable product | N/A | NOT TESTABLE |

### Additional Cart Testing

- Added products successfully to the shopping cart.
- Verified that the selected products appeared in the cart.
- Successfully increased the cart quantity to 25 products.
- Successfully deleted products from the cart.
- Verified that cart interactions worked through the storefront interface.

### BS-006 — Handle an Unavailable Product

**Expected Result:** Application responds appropriately when an unavailable or invalid product is selected.

**Actual Result:** Not testable through the current user interface.

**Explanation:** The storefront displays a predefined list of available products but does not provide a customer-facing option to enter an invalid product ID or select an unavailable product. Therefore, this scenario could not be performed through normal browser interaction.

**Final Status:** NOT TESTABLE

### Final Conclusion

The black-box testing confirmed that all nine listed products were displayed with their respective prices. Additional cart testing demonstrated successful product additions, quantity changes, and product deletions.

BS-006 remains not testable because the current user interface does not provide a method to select an unavailable product. This limitation is documented rather than incorrectly reporting the test as passed or failed.


2. Product verification results
These are the nine products verified during BS-001.
#	Product	Price	Result
1	12 passenger shuttle Sprinter	$25	PASS
2	6 passenger shuttle Ford flex	$25	PASS
3	15 passenger shuttle Sprinter	$25	PASS
4	35–40 passenger shuttle Tour bus	$25	PASS
5	Tourist Mens XL t-shirts	$25	PASS
6	Tourist Mens Large t-shirts	$25	PASS
7	Tourist Mens medium t-shirts	$25	PASS
8	Tourist Womens Large t-shirts	$25	PASS
9	Tourist Womens Meduim t-shirts	$25	PASS


3. Additional cart testing
Test scenario	Actual result	Status
Add products to cart	Products successfully added	PASS
Increase cart quantity	Successfully added up to 25 products	PASS
Delete products from cart	Products successfully deleted	PASS
Verify cart contents	Selected products appeared in cart	PASS


5. Final testing summary
- Seven planned black-box test scenarios evaluated.
- Six tests passed.
- One test was not testable through the current user interface.
- Nine products successfully displayed.
- Cart additions, quantity increases, and deletions successfully tested.
- One visual issue observed and documented.