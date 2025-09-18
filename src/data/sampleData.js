// Sample dataset representing ecosystem‑service dependency indicators.
// Each entry corresponds to a particular combination of country,
// indicator (Count, GVW, Boldrini), threshold percentage, tier (0=Direct),
// grouping level (Section, Division, Activity, Service) and the group
// name itself.  The value field holds the numeric indicator outcome.

const sampleData = [
  // Netherlands – 1% threshold, Count indicator
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Agriculture', value: 5 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Agriculture', value: 12 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Agriculture', value: 20 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Agriculture', value: 25 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Manufacturing', value: 3 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Manufacturing', value: 8 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Manufacturing', value: 14 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Manufacturing', value: 18 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Services', value: 7 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Services', value: 15 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Services', value: 22 },
  { country: 'Netherlands', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Services', value: 30 },

  // Brazil – 1% threshold, Count indicator
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Agriculture', value: 10 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Agriculture', value: 18 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Agriculture', value: 30 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Agriculture', value: 35 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Manufacturing', value: 2 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Manufacturing', value: 6 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Manufacturing', value: 10 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Manufacturing', value: 14 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Services', value: 5 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Services', value: 12 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Services', value: 18 },
  { country: 'Brazil', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Services', value: 24 },

  // Kenya – 1% threshold, Count indicator
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Agriculture', value: 8 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Agriculture', value: 16 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Agriculture', value: 28 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Agriculture', value: 32 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Manufacturing', value: 1 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Manufacturing', value: 4 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Manufacturing', value: 7 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Manufacturing', value: 10 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 0, groupType: 'Section', groupName: 'Services', value: 4 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 1, groupType: 'Section', groupName: 'Services', value: 9 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 2, groupType: 'Section', groupName: 'Services', value: 15 },
  { country: 'Kenya', indicator: 'Count', threshold: '1', tier: 3, groupType: 'Section', groupName: 'Services', value: 20 },

  // Additional records for 5% threshold and GVW indicator to illustrate multi‑indicator filtering
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 0, groupType: 'Section', groupName: 'Agriculture', value: 2.5 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 1, groupType: 'Section', groupName: 'Agriculture', value: 6.0 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 2, groupType: 'Section', groupName: 'Agriculture', value: 9.5 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 3, groupType: 'Section', groupName: 'Agriculture', value: 12.0 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 0, groupType: 'Section', groupName: 'Manufacturing', value: 1.2 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 1, groupType: 'Section', groupName: 'Manufacturing', value: 3.0 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 2, groupType: 'Section', groupName: 'Manufacturing', value: 4.8 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 3, groupType: 'Section', groupName: 'Manufacturing', value: 6.5 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 0, groupType: 'Section', groupName: 'Services', value: 3.0 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 1, groupType: 'Section', groupName: 'Services', value: 7.5 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 2, groupType: 'Section', groupName: 'Services', value: 11.0 },
  { country: 'Netherlands', indicator: 'GVW', threshold: '5', tier: 3, groupType: 'Section', groupName: 'Services', value: 14.5 },
];

export default sampleData;