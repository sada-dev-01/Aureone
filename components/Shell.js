'use client';
import SmoothScroll from './SmoothScroll';
import WatchCanvas from './WatchCanvas';
import Header from './Header';
import ScrollProgress from './ScrollProgress';
import Cursor from './Cursor';
import PageTransition from './PageTransition';
import Footer from './Footer';

// Everything that stays alive while pages change.
export default function Shell({ children }) {
  return (
    <>
      <SmoothScroll />
      <div id="bg" className="bg" />
      <WatchCanvas />
      <Header />
      <ScrollProgress />
      <main className="page">{children}</main>
      <Footer />
      <Cursor />
      <PageTransition />
    </>
  );
}
