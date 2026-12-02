import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { UserProvider } from './context/UserContext';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { ExploreEventsPage } from './pages/ExploreEventsPage';
import { MyRegistrationsPage } from './pages/MyRegistrationsPage';

export function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
          <Navbar />
          <Routes>
            <Route path="/" element={<ExploreEventsPage />} />
            <Route path="/events/:eventId" element={<EventDetailsPage />} />
            <Route path="/registrations" element={<MyRegistrationsPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
