import React from 'react';
import { motion } from 'framer-motion';
import { getCategoryCounts } from '../data/mockData';
import type { Listing } from '../data/mockData';
import { useTranslation } from 'react-i18next';

interface CategorySidebarProps {
  allListings: any[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  getVendorCategories: (bio: string) => string[];
}

export const CategorySidebar: React.FC<CategorySidebarProps> = ({
  allListings,
  selectedCategory,
  onCategoryChange,
  getVendorCategories
}) => {
  const { t } = useTranslation();
  // Count categories from vendor bios
  const categoryCounts: Record<string, number> = {
    'All Categories': allListings.length,
    'Meetings & Escorts': 0,
    'Massages': 0,
    'Adult Products': 0,
    'Hot Encounters': 0,
    'Other': 0
  };
  allListings.forEach(vendor => {
    const cats = getVendorCategories(vendor.bio);
    cats.forEach(cat => {
      if (categoryCounts[cat] !== undefined) {
        categoryCounts[cat]++;
      } else {
        categoryCounts['Other']++;
      }
    });
  });
  const categories = Object.keys(categoryCounts).map(cat => ({
    id: cat,
    name: cat,
    count: categoryCounts[cat]
  }));

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-4">
      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">{t('categories') || 'Categories'}</h3>
      
      <div className="space-y-2">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => onCategoryChange(category.id)}
            className={`w-full flex justify-between items-center px-3 py-2 rounded-lg text-left transition-colors ${
              selectedCategory === category.id 
                ? 'bg-[#0B7285] text-white' 
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <span>{category.name}</span>
            <span className={`text-sm px-2 py-1 rounded-full ${
              selectedCategory === category.id ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-700'
            }`}>
              {category.count}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};