'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Filters } from '@/app/lib/types';
import Link from 'next/link';

const FilterSection = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="py-4 border-b border-medium-gray">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center">
        <span className="font-heading text-lg uppercase tracking-wider">{title}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && <div className="mt-4">{children}</div>}
    </div>
  );
};

interface SidebarProps {
    activeFilters: Filters;
}

const Sidebar: React.FC<SidebarProps> = ({ activeFilters }) => {
  const brands = ['Nike', 'Adidas','Puma','Redtape'];

  return (
    <aside className="w-full p-6 bg-brand-white rounded-lg">
      <FilterSection title="BRAND">
        <ul className="space-y-3">
          {brands.map((brand) => (
            <li key={brand}>
              <Link
                href={`/?brand=${brand}`}
                className={`block text-sm text-dark-gray hover:text-brand-blue transition-colors ${
                  activeFilters.brands.includes(brand) ? 'font-bold text-brand-blue' : ''
                }`}
              >
                {brand}
              </Link>
            </li>
          ))}
        </ul>
      </FilterSection>
    </aside>
  );
};

export default Sidebar;
