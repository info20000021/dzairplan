# PROMPT 1 --- Project Architecture and Development Roadmap

Act as a senior frontend architect, product designer, and React
engineer.

We are building **DzairPlan**, a premium travel-planning web application
dedicated to discovering Algeria and organizing trips across the
country.

The platform should provide an elegant, immersive and practical
experience for Algerian residents, domestic tourists and international
visitors.

First inspect the current project directory, package.json, installed
dependencies, and existing files.

Do not implement the entire application yet.

Create a detailed development plan covering:

1.  Project architecture and folder structure.
2.  Landing page and Algerian destination explorer.
3.  Interactive 3D map of Algeria and regional travel visualization.
4.  Trip creation and itinerary management.
5.  Travel budget tracking and financial analytics.
6.  Transportation and accommodation information.
7.  Tourist activities, cultural experiences and local recommendations.
8.  Responsive design and accessibility.
9.  Multilingual architecture (French, Arabic and English).
10. RTL and LTR layout management.
11. Animation and performance strategy.
12. Data models and localStorage persistence.
13. Algerian localization and currency configuration.
14. Testing and production-build checks.
15. Future integration with external APIs and international expansion.

## TECHNOLOGY

-   React
-   Vite
-   JavaScript and JSX, not TypeScript
-   Custom CSS
-   Lucide React
-   Motion for React animations
-   Three.js
-   React Three Fiber
-   Drei
-   Recharts

## ALGERIAN LOCALIZATION REQUIREMENTS

Design the application with Algeria as its primary market.

-   Default currency: Algerian dinar (DZD).
-   Use Algerian currency formatting consistently.
-   Support French, Arabic and English.
-   Support right-to-left Arabic layouts and left-to-right French and
    English layouts.
-   Support configurable wilayas, communes, regions and tourist
    destinations.
-   Use a versioned administrative-geography dataset rather than
    hardcoding an assumed permanent number of wilayas.
-   Include Algerian destination categories such as coastal tourism,
    Saharan tourism, mountain tourism, cultural tourism, historical
    tourism and adventure tourism.
-   Support local transportation options: personal car, bus, train,
    domestic flights, taxi and other local transportation.
-   Provide configurable estimated prices in DZD.
-   Distinguish estimated prices from verified commercial prices.
-   Prepare the architecture for future international currencies and
    localization.

## DESIGN

Create a premium Algerian tourism identity.

-   White background: #FFFFFF
-   Deep green: #087443
-   Warm gold: #D9A441
-   Deep navy typography
-   Soft sand backgrounds
-   Premium modern sans-serif typography
-   Large editorial headings
-   Clean spacing and rounded cards
-   Subtle shadows, gradients and depth
-   Beautiful geographical visuals and smooth animations

The visual identity should evoke Algeria's Mediterranean coastline,
Sahara, mountains, architecture and cultural heritage without relying on
excessive national symbols.

## SAMPLE DATA

Use realistic Algerian destinations, including:

-   Alger
-   Oran
-   Constantine
-   Béjaïa
-   Jijel
-   Tlemcen
-   Ghardaïa
-   Timimoun
-   Taghit
-   Djanet
-   Tamanrasset
-   Tizi Ouzou
-   Annaba
-   Biskra
-   Sétif
-   Timgad

Include realistic sample descriptions, travel categories, approximate
trip costs and suggested durations.

The application must work locally without paid APIs.

Use localStorage for demonstration persistence.

Do not claim that sample data represents live transportation schedules,
accommodation availability, real-time weather, verified prices or actual
bookings.

Avoid unnecessary dependencies. Check what is already installed before
recommending additional packages.

First provide:

-   Proposed architecture.
-   Folder structure.
-   Dependencies and installation requirements.
-   Data model.
-   Implementation stages.
-   Potential technical risks.
-   Algerian localization strategy.
-   Future integration possibilities.

Wait for my approval before implementing the application.
