import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TimelineControlsProps {
  onGenerate: (filters: { startDate: string; endDate: string; reportType: string }) => void;
}

export default function TimelineControls({ onGenerate }: TimelineControlsProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportType, setReportType] = useState('');

  const handleGenerate = () => {
    onGenerate({ startDate, endDate, reportType });
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="timeline-controls">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Report Timeline Selection</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <Label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-2">Start Date</Label>
          <Input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-white"
            data-testid="input-start-date"
          />
        </div>
        <div>
          <Label htmlFor="end-date" className="block text-sm font-medium text-gray-700 mb-2">End Date</Label>
          <Input
            id="end-date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-white"
            data-testid="input-end-date"
          />
        </div>
        <div>
          <Label htmlFor="report-type" className="block text-sm font-medium text-gray-700 mb-2">Report Type</Label>
          <Select value={reportType} onValueChange={setReportType}>
            <SelectTrigger className="w-full bg-white" data-testid="select-report-type">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="daily">Daily Summary</SelectItem>
              <SelectItem value="weekly">Weekly Analysis</SelectItem>
              <SelectItem value="monthly">Monthly Overview</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-end">
          <Button
            onClick={handleGenerate}
            className="w-full bg-dsp-cyan text-white hover:bg-dsp-cyan/90"
            data-testid="button-generate-report"
          >
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );
}
