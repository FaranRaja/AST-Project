# Defect Report
These defects were deliberately seeded in the demo application so that defect detection can be demonstrated.

| ID | Summary | Steps | Expected | Actual | Severity |
|---|---|---|---|---|---|
| DEF-01 | Search is case-sensitive | Products > search "mouse" | Wireless Mouse is shown | No products found | Medium |
| DEF-02 | Negative quantity is accepted | Add item > Cart > quantity -2 | Value rejected | Total is negative | High |
| DEF-03 | Phone format is not validated | Checkout > phone "abcdef" | Validation error | Order is placed | Medium |
