import React, { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { CategorySidebar } from '../components/CategorySidebar';
import { ListingGrid } from '../components/ListingGrid';
import { supabase } from '../supabaseClient';
// ...existing code...
import { useTranslation } from 'react-i18next';
import { translateObjectFields } from '../services/translate';

export const HomePage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedTiers, setSelectedTiers] = useState<string[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);
  const { i18n } = useTranslation();

  React.useEffect(() => {
    async function fetchVendors() {
      const { data, error } = await supabase
        .from('vendors')
        .select('*');
      if (!error && data) {
        const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
        if (lang === 'fr') {
          const translated = await Promise.all(
            data.map(v => translateObjectFields(v, ['full_name','bio','city','tier'], 'en', 'fr'))
          );
          setVendors(translated);
        } else {
          setVendors(data);
        }
      }
    }
    fetchVendors();
  }, [i18n.language]);

  // Extract categories from vendor bios
  const categoryList = [
    'Meetings & Escorts',
    'Massages',
    'Adult Products',
    'Hot Encounters'
  ];
  function getVendorCategories(bio: string) {
    const cats = [];
    if (/escort|meeting/i.test(bio)) cats.push('Meetings & Escorts');
    if (/massage/i.test(bio)) cats.push('Massages');
    if (/adult product/i.test(bio)) cats.push('Adult Products');
    if (/hot encounter/i.test(bio)) cats.push('Hot Encounters');
    return cats.length ? cats : ['Other'];
  }

  const filteredVendors = React.useMemo(() => {
    return vendors.filter((vendor) => {
      if (selectedCity !== 'All Cities' && selectedCity !== 'Show All' && vendor.city !== selectedCity) {
        return false;
      }
      if (keyword && !vendor.full_name.toLowerCase().includes(keyword.toLowerCase()) &&
          !vendor.bio.toLowerCase().includes(keyword.toLowerCase())) {
        return false;
      }
      if (selectedTiers.length > 0 && !selectedTiers.includes(vendor.tier)) {
        return false;
      }
      if (selectedCategory !== 'All Categories' && !getVendorCategories(vendor.bio).includes(selectedCategory)) {
        return false;
      }
      return true;
    });
  }, [vendors, selectedCity, keyword, selectedTiers, selectedCategory]);

  return (
    <div>
      <SearchBar
  selectedCity={selectedCity}
  onCityChange={setSelectedCity}
  keyword={keyword}
  onKeywordChange={setKeyword}
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
  selectedTiers={selectedTiers}
  onTiersChange={setSelectedTiers}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <CategorySidebar
              allListings={vendors}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              getVendorCategories={getVendorCategories}
            />
          </div>
          
          <div className="lg:col-span-3">
            <ListingGrid vendors={filteredVendors} />
          </div>
        </div>
      </div>
    </div>
  );
};