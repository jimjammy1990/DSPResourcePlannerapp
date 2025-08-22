import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Label } from '@/components/ui/label';
import { apiRequest } from '@/lib/queryClient';

export default function ParameterControls() {
  const [localParams, setLocalParams] = useState({
    dailyFlights: { min: 15, max: 85 },
    truckCapacity: { min: 3, max: 12 }
  });

  const queryClient = useQueryClient();

  const { data: parameters } = useQuery({
    queryKey: ['/api/parameters'],
  });

  const updateParameterMutation = useMutation({
    mutationFn: async ({ name, currentMin, currentMax }: { name: string; currentMin: number; currentMax: number }) => {
      const response = await apiRequest('PATCH', `/api/parameters/${name}`, { currentMin, currentMax });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/parameters'] });
    }
  });

  useEffect(() => {
    if (parameters) {
      const dailyFlightsParam = parameters.find((p: any) => p.name === 'daily_flights');
      const truckCapacityParam = parameters.find((p: any) => p.name === 'truck_capacity');
      
      if (dailyFlightsParam) {
        setLocalParams(prev => ({
          ...prev,
          dailyFlights: { min: dailyFlightsParam.currentMin, max: dailyFlightsParam.currentMax }
        }));
      }
      
      if (truckCapacityParam) {
        setLocalParams(prev => ({
          ...prev,
          truckCapacity: { min: truckCapacityParam.currentMin, max: truckCapacityParam.currentMax }
        }));
      }
    }
  }, [parameters]);

  const handleSliderChange = (type: 'dailyFlights' | 'truckCapacity', minMax: 'min' | 'max', value: number) => {
    setLocalParams(prev => ({
      ...prev,
      [type]: { ...prev[type], [minMax]: value }
    }));
    
    const paramName = type === 'dailyFlights' ? 'daily_flights' : 'truck_capacity';
    const newMin = minMax === 'min' ? value : localParams[type].min;
    const newMax = minMax === 'max' ? value : localParams[type].max;
    
    updateParameterMutation.mutate({ name: paramName, currentMin: newMin, currentMax: newMax });
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="parameter-controls">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Parameter Controls</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">Daily Flight Range</Label>
          <div className="space-y-3">
            <div>
              <Label className="text-xs text-gray-600">
                Min Flights: <span data-testid="text-min-flights">{localParams.dailyFlights.min}</span>
              </Label>
              <input
                type="range"
                min="0"
                max="100"
                value={localParams.dailyFlights.min}
                onChange={(e) => handleSliderChange('dailyFlights', 'min', parseInt(e.target.value))}
                className="range-slider w-full"
                data-testid="slider-min-flights"
              />
            </div>
            <div>
              <Label className="text-xs text-gray-600">
                Max Flights: <span data-testid="text-max-flights">{localParams.dailyFlights.max}</span>
              </Label>
              <input
                type="range"
                min="0"
                max="200"
                value={localParams.dailyFlights.max}
                onChange={(e) => handleSliderChange('dailyFlights', 'max', parseInt(e.target.value))}
                className="range-slider w-full"
                data-testid="slider-max-flights"
              />
            </div>
          </div>
        </div>
        <div>
          <Label className="block text-sm font-medium text-gray-700 mb-2">Truck Capacity Range</Label>
          <div className="space-y-3">
            <div>
              <Label className="text-xs text-gray-600">
                Min Trucks: <span data-testid="text-min-trucks">{localParams.truckCapacity.min}</span>
              </Label>
              <input
                type="range"
                min="1"
                max="20"
                value={localParams.truckCapacity.min}
                onChange={(e) => handleSliderChange('truckCapacity', 'min', parseInt(e.target.value))}
                className="range-slider w-full"
                data-testid="slider-min-trucks"
              />
            </div>
            <div>
              <Label className="text-xs text-gray-600">
                Max Trucks: <span data-testid="text-max-trucks">{localParams.truckCapacity.max}</span>
              </Label>
              <input
                type="range"
                min="1"
                max="30"
                value={localParams.truckCapacity.max}
                onChange={(e) => handleSliderChange('truckCapacity', 'max', parseInt(e.target.value))}
                className="range-slider w-full"
                data-testid="slider-max-trucks"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
