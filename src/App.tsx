import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';

import './App.css';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-wood">
        {/* Navbar / Header */}
        <Header />

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            {/* 404 Page */}
            <Route
              path="*"
              element={
                <h1 className="text-center text-text-primary text-4xl mt-10">
                  404 - Page Not Found
                </h1>
              }
            />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
