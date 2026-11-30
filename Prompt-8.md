# PROMPT 8 --- Complete Application Audit, Testing and Production Readiness

Act as a senior frontend engineer and perform a systematic final review
of DzairPlan.

Inspect the existing code before making changes.

Preserve the existing design and working features.

## CHECK AND FIX

1.  Run the production build.
2.  Fix syntax errors.
3.  Fix missing imports.
4.  Fix dependency problems.
5.  Inspect browser console errors if browser testing is available.
6.  Test the landing page.
7.  Test application navigation.
8.  Test destination search.
9.  Test destination filters.
10. Test Wilaya selection.
11. Test language switching.
12. Verify French and English LTR layouts.
13. Verify Arabic RTL layouts.
14. Verify DZD currency formatting.
15. Test trip creation.
16. Test trip editing and deletion.
17. Test multi-destination journeys.
18. Test itinerary creation.
19. Test itinerary editing and removal.
20. Test itinerary ordering.
21. Verify localStorage persistence.
22. Verify malformed-storage error handling.
23. Test budget calculations.
24. Test expense editing and deletion.
25. Verify chart data.
26. Inspect the 3D Algeria geographical experience.
27. Test the 3D fallback.
28. Check responsive layouts at desktop, tablet and mobile sizes.
29. Inspect overlapping elements.
30. Check clipping and broken spacing.
31. Verify animations and reduced-motion behavior.
32. Check keyboard navigation.
33. Verify form labels and focus states.
34. Check color contrast.
35. Check accessibility.
36. Check that no secrets or API keys are present in the source code.
37. Remove obvious dead code and unused imports when safe.
38. Check that all visible buttons and controls perform their advertised
    actions.
39. Verify that sample data is not presented as live information.
40. Verify that no fake booking, transport or accommodation availability
    is displayed.

## ALGERIAN LOCALIZATION AUDIT

Specifically verify:

-   DZD is the default currency.
-   Amounts are formatted consistently.
-   Algerian destination names display correctly.
-   Wilaya and commune data are configurable.
-   Arabic RTL does not break the interface.
-   French and English LTR remain functional.
-   All travel estimates are clearly labeled.
-   No unsupported real-time transportation information is claimed.
-   The data model can support future administrative and geographical
    updates.

## PERFORMANCE AUDIT

Review:

-   Application loading.
-   3D rendering performance.
-   Image optimization.
-   Component re-rendering.
-   Unnecessary dependencies.
-   Responsive rendering.
-   Large data collections.
-   Browser storage performance.

## FINAL PRODUCTION CHECK

Run the production build again after making fixes.

If browser testing tools are unavailable, be honest and perform the
checks that can be completed through source inspection and terminal
commands.

Do not claim that a test passed unless it was actually run.

## FINAL REPORT

At the end, report:

-   Features completed.
-   Bugs fixed.
-   Files created or modified.
-   Commands actually executed.
-   Tests actually performed.
-   Production-build result.
-   Remaining limitations.
-   Known technical risks.
-   Required environment variables, if any.
-   Command needed to start the project.

## IMPORTANT PRODUCT LIMITATIONS

DzairPlan's initial version is a local frontend prototype.

Do not claim that it supports:

-   Real-time hotel availability.
-   Confirmed accommodation reservations.
-   Actual transportation bookings.
-   Live flight prices.
-   Live road traffic.
-   Verified real-time weather.
-   Cloud synchronization.
-   Real-time payment processing.

Prepare the architecture for future integration with reliable external
services, official data providers and commercial partners.

Preserve a clean, scalable, secure and maintainable codebase.

The final result must be a polished, functional and professional
Algerian travel-planning application.
