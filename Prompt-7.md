# PROMPT 7 --- Algerian Travel Budget Tracker and Financial Analytics

Now implement DzairPlan's complete travel budget tracker.

The budget system must be designed for the Algerian market, with DZD as
the default currency.

## BUDGET OVERVIEW

Show:

-   Total estimated trip budget.
-   Total estimated expenses.
-   Remaining budget.
-   Percentage of budget consumed.
-   Average expense per traveler.
-   Estimated daily spending.
-   Budget distribution by category.

## EXPENSE MANAGEMENT

Allow users to add an expense with:

-   Expense name.
-   Amount.
-   Currency.
-   Category.
-   Date.
-   Destination.
-   Wilaya.
-   Optional description.
-   Payment method.
-   Number of beneficiaries where relevant.

Allow expenses to be edited and deleted.

## ALGERIAN EXPENSE CATEGORIES

Support:

1.  Transportation.
2.  Fuel.
3.  Accommodation.
4.  Food and restaurants.
5.  Tourist activities.
6.  Guided excursions.
7.  Museums and monuments.
8.  Shopping.
9.  Local transportation.
10. Parking and road expenses.
11. Other expenses.

## ALGERIAN TRANSPORTATION EXPENSES

Include sample expense types such as:

-   Fuel.
-   Highway tolls.
-   Bus tickets.
-   Train tickets.
-   Domestic flight estimates.
-   Taxi.
-   Vehicle rental.
-   Local transportation.

Do not represent sample values as verified current tariffs.

## FINANCIAL CALCULATIONS

Calculate:

-   Total estimated budget.
-   Total expenses.
-   Remaining budget.
-   Budget utilization percentage.
-   Category breakdown.
-   Daily expenditure.
-   Expense per traveler.
-   Spending by destination.

Show a clear warning when spending exceeds the allocated budget.

## CHARTS AND ANALYTICS

Use Recharts to create:

-   Expense breakdown by category.
-   Daily spending evolution.
-   Estimated versus actual spending.
-   Spending distribution by destination.
-   Budget utilization progress.

## CURRENCY AND VALIDATION

Default currency: DZD.

Use consistent Algerian dinar formatting.

Prepare the system for future additional currencies.

Requirements:

-   Reject invalid expense amounts.
-   Reject negative values.
-   Handle empty values correctly.
-   Validate numerical inputs.
-   Keep calculations consistent after adding, editing or deleting
    expenses.
-   Avoid floating-point rounding errors in monetary calculations.
-   Use an explicit currency conversion rate only when a verified rate
    is supplied.
-   Never silently convert between currencies.

## DATA PERSISTENCE

Persist all expenses using the existing localStorage utilities.

Ensure the budget remains synchronized with the associated trip.

## DESIGN

Use:

-   Clean white surfaces.
-   Deep green data visualizations.
-   Warm gold highlights.
-   Modern typography.
-   Responsive chart layouts.
-   Professional summary cards.
-   Clear financial indicators.

Keep the implementation modular and integrate it with the existing trip
data model.

Test the calculations and interactions using several sample Algerian
travel expenses.

Ensure displayed totals and chart data remain consistent after
refreshing the browser.

Do not describe estimated expenses as live market prices.
