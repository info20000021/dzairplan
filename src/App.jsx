import Layout from './components/Layout'
import { useRoute } from './hooks/useRoute'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import DestinationsPage from './pages/DestinationsPage'
import PlanPage from './pages/PlanPage'
import TripsPage from './pages/TripsPage'
import ItineraryPage from './pages/ItineraryPage'
import BudgetPage from './pages/BudgetPage'
import InfoPage from './pages/InfoPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

// Hash path -> page component. Unknown paths fall through to NotFoundPage.
const PAGES = {
  home: HomePage,
  explore: ExplorePage,
  destinations: DestinationsPage,
  plan: PlanPage,
  trips: TripsPage,
  itinerary: ItineraryPage,
  budget: BudgetPage,
  info: InfoPage,
  settings: SettingsPage,
}

export default function App() {
  const { path } = useRoute()
  const Page = PAGES[path] || NotFoundPage
  return (
    <Layout currentPath={path}>
      <Page />
    </Layout>
  )
}
