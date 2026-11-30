# PROMPT 6 --- Trip Creation, Travel Planning and Itinerary Management

Implement DzairPlan's complete trip creation and itinerary management
features.

## TRIP CREATION

Allow users to create a trip with:

-   Trip name.
-   Starting location.
-   Destination.
-   Wilaya.
-   Optional intermediate destinations.
-   Departure date.
-   Return date.
-   Number of travelers.
-   Traveler category.
-   Transportation preference.
-   Estimated total budget.
-   Currency.
-   Additional notes.

Allow trips to be edited and deleted.

Display saved trips in a polished card layout.

## MULTI-DESTINATION TRIPS

Allow users to organize journeys involving several Algerian
destinations.

Examples:

-   Alger → Tipaza → Cherchell.
-   Oran → Tlemcen → Aïn Témouchent.
-   Béjaïa → Jijel → Skikda.
-   Ghardaïa → Timimoun → Adrar.
-   Tamanrasset → Assekrem → Hoggar.
-   Djanet → Tassili n'Ajjer.

These are itinerary examples, not verified travel-time or road-condition
recommendations.

## ITINERARY MANAGEMENT

Allow users to add activities to a trip.

Each activity should contain:

-   Activity title.
-   Date.
-   Optional time.
-   Location.
-   Wilaya.
-   Category.
-   Description.
-   Estimated cost in DZD.
-   Duration.
-   Additional notes.

Suggested categories:

-   Cultural visits.
-   Historical monuments.
-   Nature.
-   Hiking.
-   Beach activities.
-   Restaurants.
-   Shopping.
-   Desert excursions.
-   Museums.
-   Family activities.
-   Other.

## ITINERARY FEATURES

-   Add activities.
-   Edit activities.
-   Remove activities.
-   Reorder activities using reliable controls.
-   Organize activities by day.
-   Display activities in a clear visual timeline.
-   Show daily estimated expenses.
-   Display the complete trip summary.
-   Show useful empty states.

## TRIP VALIDATION

Validate:

-   Required fields.
-   Date ranges.
-   Departure and return dates.
-   Activity dates.
-   Number of travelers.
-   Budget values.
-   Missing destinations.

## DATA AND PERSISTENCE

Use a consistent data model.

Persist trips and itinerary activities in localStorage.

Requirements:

-   Initialize sample data without overwriting existing user changes.
-   Handle malformed stored data gracefully.
-   Handle unavailable storage.
-   Synchronize related trip and activity information.
-   Maintain consistent record identifiers.
-   Avoid orphaned activities when trips are deleted.
-   Support editing without data loss.

## DESIGN

Maintain the existing DzairPlan visual identity:

-   White.
-   Deep green.
-   Warm gold.
-   Modern typography.
-   Polished forms.
-   Subtle animations.
-   Responsive layouts.
-   French, Arabic and English support.
-   Correct RTL and LTR layouts.

This is a local frontend demonstration.

Do not claim that trip data is synchronized with a cloud database.

Test:

-   Creating trips.
-   Editing trips.
-   Deleting trips.
-   Refreshing saved trips.
-   Adding activities.
-   Editing activities.
-   Removing activities.
-   Reordering activities.
-   Multi-destination planning.
-   Data persistence.

Fix any bugs discovered.
