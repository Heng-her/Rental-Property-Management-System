# SmartRent — System Business Flow

## 1. Main System Flow

User
-> Organization / Property Management
-> Owners
-> Properties
-> Buildings
-> Floors
-> Rooms
-> Tenants
-> Rental Contracts
-> Utility Meters
-> Meter Readings
-> Utility Charges
-> Monthly Invoices
-> Payments
-> Outstanding Balances

## 2. Property Setup Flow

1. Create a property owner.
2. Create a property.
3. Assign one or multiple owners.
4. Configure the property type.
5. Create buildings if necessary.
6. Create floors if necessary.
7. Create rental rooms.
8. Configure rental prices.
9. Configure utility meters.
10. Configure utility rates.

## 3. Tenant Rental Flow

1. Register a tenant.
2. Select an available room.
3. Create a rental contract.
4. Configure rental start and end dates.
5. Set monthly rental price.
6. Set security deposit.
7. Configure payment due date.
8. Activate the contract.
9. Room becomes occupied during the contract period.

When a contract ends, preserve the historical information and update room availability based on other valid contracts.

## 4. Monthly Utility Flow

1. Select property and billing period.
2. Retrieve active utility meters.
3. Retrieve previous valid readings.
4. Enter current readings.
5. Upload meter photographs if available.
6. Calculate consumption.
7. Apply effective utility rates.
8. Calculate water charges.
9. Calculate electricity charges.
10. Review and finalize readings.

For shared meters, calculate the main meter consumption first, then allocate consumption according to the configured allocation method.

## 5. Monthly Billing Flow

1. Select billing period.
2. Retrieve active rental contracts.
3. Retrieve applicable rent amounts.
4. Retrieve finalized utility charges.
5. Add additional charges.
6. Add outstanding balances where applicable.
7. Apply discounts if authorized.
8. Calculate invoice totals.
9. Preview billing results.
10. Generate invoices.
11. Notify tenants.

Do not generate duplicate invoices for the same billing period and contract.

## 6. Payment Flow

1. Select an invoice or tenant account.
2. Enter payment amount.
3. Select payment method.
4. Enter transaction reference if applicable.
5. Confirm payment.
6. Allocate payment to invoice balances.
7. Update outstanding balances.
8. Update invoice payment statuses.
9. Generate receipt.
10. Preserve payment history.

Partial payments are supported.

One payment may be allocated across multiple invoices when appropriate.

## 7. Contract Lifecycle

Draft
-> Active
-> Renewed
-> Expired
-> Terminated

Historical contracts must remain available.

## 8. Invoice Lifecycle

Draft
-> Issued
-> Partially Paid
-> Paid
-> Overdue
-> Void

Issued invoices must not be silently overwritten.

## 9. Reporting Flow

Reports must use actual financial transactions.

Distinguish:

- Total invoiced.
- Total collected.
- Outstanding balances.
- Rental revenue.
- Utility charges.
- Actual expenses.
- Net cash flow.

Do not treat an issued invoice as collected income.

## 10. Main Business Rule

Every operation must respect:

- Property ownership.
- Organization access.
- User roles.
- Contract periods.
- Billing periods.
- Historical utility rates.
- Financial transaction history.

All financial calculations must be performed and validated on the backend.
