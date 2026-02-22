/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AdminPanel from './components/AdminPanel';

export default function App() {
  // refreshKey increments whenever the admin panel saves changes,
  // triggering ProductGrid to reload from localStorage
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ProductGrid refreshKey={refreshKey} />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <AdminPanel onProductsChange={() => setRefreshKey(k => k + 1)} />
    </div>
  );
}
