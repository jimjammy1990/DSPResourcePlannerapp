import { useState } from 'react';
import TimelineControls from '@/components/Reports/TimelineControls';
import FlightStripChart from '@/components/Reports/FlightStripChart';
import ImportStatus from '@/components/Reports/ImportStatus';
import { useToast } from '@/hooks/use-toast';

export default function Reports() {
  const { toast } = useToast();

  const handleGenerateReport = (filters: { startDate: string; endDate: string; reportType: string }) => {
    toast({ title: `Generating ${filters.reportType} report for ${filters.startDate} to ${filters.endDate}` });
  };

  return (
    <div className="p-4 space-y-6" data-testid="reports-page">
      <TimelineControls onGenerate={handleGenerateReport} />
      <FlightStripChart />
      <ImportStatus />
    </div>
  );
}
