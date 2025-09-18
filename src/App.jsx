import React, { useState, useMemo } from 'react';
// Load the aggregated dataset derived from the compiled Excel workbooks.  This
// JSON file was generated in the container based on the Count/GVW/Boldrini
// indicators by ISIC Section for the Netherlands.
// Load the comprehensive dataset generated from the compiled Excel workbooks.
// This JSON includes results at the Section, Division, Activity and Service
// levels for both Count and GVW indicators at 1% and 5% thresholds, along
// with the Boldrini indicator (Score×GV) without a threshold.  Each record
// specifies the country, indicator, threshold, tier, group type and
// group name.
import dataset from './data/netherlands_full_data.json';
import FilterPanel from './components/FilterPanel.jsx';
import ChartDisplay from './components/ChartDisplay.jsx';

/**
 * Root component for the ecosystem‑service dependency explorer.  It
 * orchestrates filter state, performs data aggregation based on those
 * filters and delegates rendering to child components.  All state
 * resides in this component and flows down through props.
 */
export default function App() {
  // Extract unique lists of options from the sample data.  These
  // computations run once at component initialisation.
  // Determine option lists from the dataset.  Sorting ensures a stable order.
  const countries = useMemo(() => Array.from(new Set(dataset.map((d) => d.country))).sort(), []);
  const indicators = useMemo(() => Array.from(new Set(dataset.map((d) => d.indicator))).sort(), []);
  const thresholds = useMemo(() => Array.from(new Set(dataset.map((d) => d.threshold))).sort((a, b) => {
    // Keep non‑numeric thresholds (e.g. 'NA' for Boldrini) at the end
    const naA = isNaN(parseFloat(a));
    const naB = isNaN(parseFloat(b));
    if (naA && naB) return a.localeCompare(b);
    if (naA) return 1;
    if (naB) return -1;
    return parseFloat(a) - parseFloat(b);
  }), []);
  const groupTypes = useMemo(() => Array.from(new Set(dataset.map((d) => d.groupType))).sort(), []);
  const maxAvailableTier = useMemo(() => Math.max(...dataset.map((d) => d.tier)), []);

  // Initialise state with sensible defaults (first element in each list).
  const [selectedCountry, setSelectedCountry] = useState(countries[0] ?? '');
  const [selectedIndicator, setSelectedIndicator] = useState(indicators[0] ?? '');
  const [selectedThreshold, setSelectedThreshold] = useState(thresholds[0] ?? '');
  const [selectedGroupType, setSelectedGroupType] = useState(groupTypes[0] ?? '');
  const [selectedMaxTier, setSelectedMaxTier] = useState(maxAvailableTier);

  // Filter the sample data according to the current selections.
  const filtered = useMemo(() => {
    return dataset.filter((d) =>
      d.country === selectedCountry &&
      d.indicator === selectedIndicator &&
      d.threshold === selectedThreshold &&
      d.groupType === selectedGroupType &&
      d.tier <= selectedMaxTier
    );
  }, [selectedCountry, selectedIndicator, selectedThreshold, selectedGroupType, selectedMaxTier]);

  // Determine the list of tiers present in the filtered data (up to
  // selectedMaxTier).  This ensures the chart always renders the same
  // number of stacks regardless of missing tiers.
  const tiers = useMemo(() => {
    const uniqueTiers = new Set(filtered.map((d) => d.tier));
    return Array.from({ length: selectedMaxTier + 1 }, (_, i) => i).filter((t) => uniqueTiers.has(t));
  }, [filtered, selectedMaxTier]);

  // Aggregate the filtered data by groupName and tier.  Each object
  // produced has a `groupName` and `tier_0`, `tier_1`, ... keys for
  // each tier up to selectedMaxTier.  Missing combinations are filled
  // with zero so the bar chart always receives complete data.
  const aggregated = useMemo(() => {
    const acc = {};
    // Aggregate values by groupName and tier
    for (const record of filtered) {
      const { groupName, tier, value } = record;
      if (!acc[groupName]) {
        // Initialise with zeros for each tier up to the selected max
        acc[groupName] = { groupName };
        for (let i = 0; i <= selectedMaxTier; i++) {
          acc[groupName][`tier_${i}`] = 0;
        }
      }
      acc[groupName][`tier_${tier}`] += value;
    }
    let aggregatedArray = Object.values(acc);
    // Determine how many groups to keep based on the selected group type.
    // We compute a total across all tiers for sorting.
    const limitMap = {
      Section: 10,
      Division: 15,
      Activity: 20,
      Service: 15,
    };
    const limit = limitMap[selectedGroupType] ?? 10;
    // Compute totals for sorting
    aggregatedArray = aggregatedArray.map((item) => {
      let total = 0;
      for (let i = 0; i <= selectedMaxTier; i++) {
        total += item[`tier_${i}`] ?? 0;
      }
      return { ...item, __total: total };
    });
    // Sort descending by total and take top N
    aggregatedArray.sort((a, b) => b.__total - a.__total);
    aggregatedArray = aggregatedArray.slice(0, limit);
    // Remove the temporary __total property
    aggregatedArray = aggregatedArray.map(({ __total, ...rest }) => rest);
    return aggregatedArray;
  }, [filtered, selectedMaxTier, selectedGroupType]);

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Ecosystem‑Service Dependency Explorer</h1>
        <p className="max-w-2xl text-sm text-gray-700 dark:text-gray-300">
          Select a country, indicator type, threshold, maximum tier and grouping level to explore how ecosystem service dependencies propagate through supply chains.  The chart below shows the selected indicator values by group and tier.
        </p>
      </header>
      <FilterPanel
        countries={countries}
        indicators={indicators}
        thresholds={thresholds}
        maxTier={maxAvailableTier}
        groupTypes={groupTypes}
        selectedCountry={selectedCountry}
        selectedIndicator={selectedIndicator}
        selectedThreshold={selectedThreshold}
        selectedGroupType={selectedGroupType}
        selectedMaxTier={selectedMaxTier}
        onCountryChange={setSelectedCountry}
        onIndicatorChange={setSelectedIndicator}
        onThresholdChange={setSelectedThreshold}
        onGroupTypeChange={setSelectedGroupType}
        onMaxTierChange={setSelectedMaxTier}
      />
      <ChartDisplay data={aggregated} tiers={tiers} groupLabel={selectedGroupType} />
    </div>
  );
}