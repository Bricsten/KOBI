import * as React from 'react';
import { useTranslation } from 'react-i18next';
// ...existing code...

interface SearchBarProps {
	selectedCity: string;
	onCityChange: (city: string) => void;
	keyword: string;
	onKeywordChange: (keyword: string) => void;
	selectedCategory: string;
	onCategoryChange: (category: string) => void;
	selectedTiers: string[];
	onTiersChange: (tiers: string[]) => void;
}

const cities = [
	'Cameroon',
	'Buea',
	'Limbe',
	'Douala',
	'Yaoundé',
	'Bafoussam',
	'Kribi',
];

const categories = [
	'meetings-escorts',
	'massages',
	'adult products',
	'hot encounters',
];

export const SearchBar: React.FC<SearchBarProps> = ({
	selectedCity,
	onCityChange,
	keyword,
	onKeywordChange,
	selectedCategory,
	onCategoryChange,
	selectedTiers,
	onTiersChange,
}) => {
	const tiers = ['Premium', 'Standard', 'Moderate'];
	const { t } = useTranslation();
	return (
		<form className="flex flex-col md:flex-row gap-4 items-center p-4 bg-white dark:bg-gray-900 rounded shadow" onSubmit={e => e.preventDefault()}>
			<select
				className="border rounded px-3 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-200 border-gray-300 dark:border-gray-700"
				value={selectedCity}
				onChange={e => onCityChange(e.target.value)}
			>
				<option value="Show All">{t('showAll')}</option>
				{cities.map(c => (
					<option key={c} value={c}>{c}</option>
				))}
			</select>
			<input
				type="text"
				className="border rounded px-3 py-2 flex-1 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-200 border-gray-300 dark:border-gray-700 placeholder-gray-400"
				placeholder={t('searchKeywords') as string}
				value={keyword}
				onChange={e => onKeywordChange(e.target.value)}
			/>
			<select
				className="border rounded px-3 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-200 border-gray-300 dark:border-gray-700"
				value={selectedCategory}
				onChange={e => onCategoryChange(e.target.value)}
			>
				<option value="">{t('showAll')}</option>
				{categories.map(cat => (
					<option key={cat} value={cat}>{cat}</option>
				))}
			</select>
			<div className="flex gap-2">
				{tiers.map(tier => (
					<label key={tier} className="flex items-center gap-1 text-gray-700 dark:text-gray-200">
						<input
							type="checkbox"
							checked={selectedTiers.includes(tier)}
							onChange={() => {
								if (selectedTiers.includes(tier)) {
									onTiersChange(selectedTiers.filter(x => x !== tier));
								} else {
									onTiersChange([...selectedTiers, tier]);
								}
							}}
						/>
						{tier}
					</label>
				))}
			</div>
		</form>
	);
};