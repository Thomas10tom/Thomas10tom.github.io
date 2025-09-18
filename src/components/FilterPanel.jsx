import React from 'react';

/**
 * FilterPanel displays a set of dropdowns for selecting country,
 * indicator, threshold, maximum tier to include in the plot, and
 * grouping level (Section, Division, Activity or Service).  The
 * available options are passed in via props and the current
 * selections are controlled by the parent component.  When a
 * selection changes, the corresponding setter function is invoked.
 */
export default function FilterPanel({
  countries,
  indicators,
  thresholds,
  maxTier,
  groupTypes,
  selectedCountry,
  selectedIndicator,
  selectedThreshold,
  selectedGroupType,
  selectedMaxTier,
  onCountryChange,
  onIndicatorChange,
  onThresholdChange,
  onGroupTypeChange,
  onMaxTierChange,
}) {
  return (
    <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 p-4 bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="country-select">Country</label>
        <select
          id="country-select"
          className="block w-48 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          value={selectedCountry}
          onChange={(e) => onCountryChange(e.target.value)}
        >
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="indicator-select">Indicator</label>
        <select
          id="indicator-select"
          className="block w-48 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          value={selectedIndicator}
          onChange={(e) => onIndicatorChange(e.target.value)}
        >
          {indicators.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="threshold-select">Threshold (%)</label>
        <select
          id="threshold-select"
          className="block w-24 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          value={selectedThreshold}
          onChange={(e) => onThresholdChange(e.target.value)}
        >
          {thresholds.map((thr) => (
            <option key={thr} value={thr}>{thr}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="tier-select">Max Tier</label>
        <select
          id="tier-select"
          className="block w-24 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          value={selectedMaxTier}
          onChange={(e) => onMaxTierChange(Number(e.target.value))}
        >
          {Array.from({ length: maxTier + 1 }, (_, i) => i).map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="group-type-select">Group By</label>
        <select
          id="group-type-select"
          className="block w-36 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          value={selectedGroupType}
          onChange={(e) => onGroupTypeChange(e.target.value)}
        >
          {groupTypes.map((gt) => (
            <option key={gt} value={gt}>{gt}</option>
          ))}
        </select>
      </div>
    </div>
  );
}