import Navbar from './Navbar';
import Footer from './Footer';
import ToastContainer from './Toast';
import ScrollToTop from './ScrollToTop';

export default function Layout({ children }) {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      {/* Sentinel used by IntersectionObserver to show back-to-top button without scroll listeners */}
      <div id="scroll-sentinel" className="absolute top-0 left-0 h-[420px] w-px pointer-events-none" aria-hidden="true" />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTop />
      <ToastContainer />
    </div>
  );
}
