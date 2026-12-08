/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CapabilitiesBento from './components/CapabilitiesBento';
import TestDirectory, { CategoryFilter } from './components/TestDirectory';
import QualityBenchmarks from './components/QualityBenchmarks';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Assays');
  const [selectedAssayIds, setSelectedAssayIds] = useState<string[]>([
    'assay-comp-metabolic',
  ]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFilterFromBento = (
    category: Exclude<CategoryFilter, 'All Assays'>
  ) => {
    setActiveCategory(category);
    scrollToSection('test-menu');
  };

  const handleToggleAssay = (id: string) => {
    setSelectedAssayIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRemoveAssay = (id: string) => {
    setSelectedAssayIds((prev) => prev.filter((item) => item !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        selectedCount={selectedAssayIds.length}
        onBookClick={() => scrollToSection('booking')}
      />

      <main className="flex-1">
        <HeroSection onBookClick={() => scrollToSection('booking')} />

        <CapabilitiesBento onFilterCategory={handleFilterFromBento} />

        <TestDirectory
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedAssayIds={selectedAssayIds}
          onToggleAssay={handleToggleAssay}
          onProceedToBooking={() => scrollToSection('booking')}
        />

        <QualityBenchmarks />

        <BookingSection
          selectedAssayIds={selectedAssayIds}
          onRemoveAssay={handleRemoveAssay}
          onClearAssays={() => setSelectedAssayIds([])}
        />
      </main>

      <Footer />
    </div>
  );
}
