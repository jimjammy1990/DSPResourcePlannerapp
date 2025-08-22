import { useState } from 'react';
import FiltersPanel from '@/components/Dashboard/FiltersPanel';
import ParameterControls from '@/components/Dashboard/ParameterControls';
import KPIDashboard from '@/components/Dashboard/KPIDashboard';
import HourlyChart from '@/components/Dashboard/HourlyChart';

export default function Dashboard() {
  const [filters, setFilters] = useState({
    region: '',
    airport: '',
    airlines: [] as string[]
  });

  const handleFiltersChange = (newFilters: { region?: string; airport?: string; airlines?: string[] }) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters
    }));
  };

  return (
    <div className="p-4 space-y-6" data-testid="dashboard-page">
      <FiltersPanel onFiltersChange={handleFiltersChange} />
      <ParameterControls />
      <KPIDashboard />
      <HourlyChart />
    </div>
  );
}
