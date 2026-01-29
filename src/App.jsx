import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import WhyKBC from './components/WhyKBC';
import Gallery from './components/Gallery';
import VideoShowcase from './components/VideoShowcase';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Menu />
      <WhyKBC />
      <Gallery />
      <VideoShowcase />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;