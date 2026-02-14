import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './contexts/WalletContext';
import { BlockchainProvider } from './contexts/BlockchainContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
// Placeholders for now
const CoursesPage = () => <div className="pt-20 text-center">Courses Page Coming Soon</div>;
const CourseDetailPage = () => <div className="pt-20 text-center">Course Detail Page Coming Soon</div>;
const DashboardPage = () => <div className="pt-20 text-center">Dashboard Page Coming Soon</div>;
const InstructorStudio = () => <div className="pt-20 text-center">Instructor Studio Coming Soon</div>;

function App() {
  return (
    <Router>
      <WalletProvider>
        <BlockchainProvider>
          <div className="min-h-screen bg-background font-sans text-secondary selection:bg-primary/20">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/course/:id" element={<CourseDetailPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/teach" element={<InstructorStudio />} />
              </Routes>
            </main>
          </div>
        </BlockchainProvider>
      </WalletProvider>
    </Router>
  );
}

export default App;
