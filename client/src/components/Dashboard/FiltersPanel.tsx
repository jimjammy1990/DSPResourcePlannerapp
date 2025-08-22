import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';
import { regions, airportsByRegion, airlinesByAirport, aircraftTypes } from '@/lib/mockData';
import { apiRequest } from '@/lib/queryClient';
import { insertFlightSchema } from '@shared/schema';
import { useToast } from '@/hooks/use-toast';

interface FiltersPanelProps {
  onFiltersChange: (filters: { region?: string; airport?: string; airlines?: string[] }) => void;
}

export default function FiltersPanel({ onFiltersChange }: FiltersPanelProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('');
  const [selectedAirport, setSelectedAirport] = useState<string>('');
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  
  const [flightForm, setFlightForm] = useState({
    flightNumber: '',
    date: '',
    departureTime: '',
    aircraftType: '',
    terminal: '',
    airline: '',
    isNewCustomer: false
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createFlightMutation = useMutation({
    mutationFn: async (flight: any) => {
      const response = await apiRequest('POST', '/api/flights', flight);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Flight added successfully" });
      queryClient.invalidateQueries({ queryKey: ['/api/flights'] });
      setFlightForm({
        flightNumber: '',
        date: '',
        departureTime: '',
        aircraftType: '',
        terminal: '',
        airline: '',
        isNewCustomer: false
      });
    },
    onError: () => {
      toast({ title: "Failed to add flight", variant: "destructive" });
    }
  });

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedAirport('');
    setSelectedAirlines([]);
    onFiltersChange({ region, airport: '', airlines: [] });
  };

  const handleAirportChange = (airport: string) => {
    setSelectedAirport(airport);
    setSelectedAirlines([]);
    onFiltersChange({ region: selectedRegion, airport, airlines: [] });
  };

  const handleAirlineToggle = (airline: string) => {
    const newAirlines = selectedAirlines.includes(airline)
      ? selectedAirlines.filter(a => a !== airline)
      : [...selectedAirlines, airline];
    
    setSelectedAirlines(newAirlines);
    onFiltersChange({ region: selectedRegion, airport: selectedAirport, airlines: newAirlines });
  };

  const handleAddFlight = () => {
    try {
      const flightData = {
        ...flightForm,
        airport: selectedAirport,
        region: selectedRegion
      };
      
      const validatedData = insertFlightSchema.parse(flightData);
      createFlightMutation.mutate(validatedData);
    } catch (error) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
    }
  };

  const availableAirports = selectedRegion ? airportsByRegion[selectedRegion] || [] : [];
  const availableAirlines = selectedAirport ? airlinesByAirport[selectedAirport] || [] : [];

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="filters-panel">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Filters & Flight Input</h3>
      
      {/* Multi-level Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <Label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-2">Region</Label>
          <Select value={selectedRegion} onValueChange={handleRegionChange}>
            <SelectTrigger className="w-full bg-white" data-testid="select-region">
              <SelectValue placeholder="Select Region" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {regions.map(region => (
                <SelectItem key={region} value={region}>{region}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="airport" className="block text-sm font-medium text-gray-700 mb-2">Airport</Label>
          <Select value={selectedAirport} onValueChange={handleAirportChange} disabled={!selectedRegion}>
            <SelectTrigger className="w-full bg-white" data-testid="select-airport">
              <SelectValue placeholder="Select Airport" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {availableAirports.map(airport => (
                <SelectItem key={airport} value={airport}>{airport}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">Airlines</Label>
          <div className="border border-gray-300 rounded-lg bg-white p-2 max-h-32 overflow-y-auto" data-testid="airlines-multiselect">
            {availableAirlines.map(airline => (
              <label key={airline} className="flex items-center space-x-2 cursor-pointer py-1">
                <input
                  type="checkbox"
                  checked={selectedAirlines.includes(airline)}
                  onChange={() => handleAirlineToggle(airline)}
                  className="rounded"
                  data-testid={`checkbox-airline-${airline}`}
                />
                <span className="text-sm text-gray-700">{airline}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Flight Input Section */}
      <div className="border-t pt-4">
        <h4 className="font-medium text-gray-800 mb-3">Add Flight Details</h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <Input
            placeholder="Flight Number"
            value={flightForm.flightNumber}
            onChange={(e) => setFlightForm(prev => ({ ...prev, flightNumber: e.target.value }))}
            className="bg-white"
            data-testid="input-flight-number"
          />
          <Input
            type="date"
            value={flightForm.date}
            onChange={(e) => setFlightForm(prev => ({ ...prev, date: e.target.value }))}
            className="bg-white"
            data-testid="input-date"
          />
          <Input
            type="time"
            value={flightForm.departureTime}
            onChange={(e) => setFlightForm(prev => ({ ...prev, departureTime: e.target.value }))}
            className="bg-white"
            data-testid="input-time"
          />
          <Select value={flightForm.aircraftType} onValueChange={(value) => setFlightForm(prev => ({ ...prev, aircraftType: value }))}>
            <SelectTrigger className="bg-white" data-testid="select-aircraft-type">
              <SelectValue placeholder="Aircraft" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {aircraftTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            placeholder="Terminal"
            value={flightForm.terminal}
            onChange={(e) => setFlightForm(prev => ({ ...prev, terminal: e.target.value }))}
            className="bg-white"
            data-testid="input-terminal"
          />
        </div>
        <div className="flex justify-end mt-3">
          <Button 
            onClick={handleAddFlight}
            className="bg-dsp-cyan text-white hover:bg-dsp-cyan/90"
            disabled={createFlightMutation.isPending}
            data-testid="button-add-flight"
          >
            <Plus className="mr-2" size={16} />
            Add Flight
          </Button>
        </div>
      </div>
    </div>
  );
}
