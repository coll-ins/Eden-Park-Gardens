import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteShell'
import {
  AboutPage,
  AccommodationPage,
  ContactPage,
  EventsPage,
  HomePage,
  KidsFunPage,
  RestaurantPage,
} from './pages'
import './styles.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />} path="/">
          <Route element={<HomePage />} index />
          <Route element={<RestaurantPage />} path="restaurant" />
          <Route element={<KidsFunPage />} path="kids-fun-park" />
          <Route element={<EventsPage />} path="events" />
          <Route element={<AccommodationPage />} path="accommodation" />
          <Route element={<AboutPage />} path="about" />
          <Route element={<ContactPage />} path="contact" />
          <Route element={<Navigate replace to="/" />} path="*" />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
