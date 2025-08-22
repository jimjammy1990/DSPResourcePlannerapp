import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plane, Check } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function TruckStaffConfig() {
  const [configs, setConfigs] = useState<Record<string, { trucks: number; staff: number }>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: aircraftConfigs, isLoading } = useQuery({
    queryKey: ['/api/aircraft-configs'],
  });

  const updateConfigMutation = useMutation({
    mutationFn: async (config: { aircraftType: string; trucksRequired: number; staffRequired: number }) => {
      const response = await apiRequest('POST', '/api/aircraft-configs', config);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Configuration updated successfully" });
      queryClient.invalidateQueries({ queryKey: ['/api/aircraft-configs'] });
    },
    onError: () => {
      toast({ title: "Failed to update configuration", variant: "destructive" });
    }
  });

  const handleConfigChange = (aircraftType: string, field: 'trucks' | 'staff', value: number) => {
    setConfigs(prev => ({
      ...prev,
      [aircraftType]: {
        ...prev[aircraftType],
        [field]: value
      }
    }));
  };

  const handleSave = (aircraftType: string) => {
    const config = configs[aircraftType];
    if (config) {
      updateConfigMutation.mutate({
        aircraftType,
        trucksRequired: config.trucks,
        staffRequired: config.staff
      });
    }
  };

  if (isLoading) {
    return <div className="bg-white rounded-xl p-4 shadow-lg">Loading...</div>;
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="truck-staff-config">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Truck & Staff Configuration</h3>
      <div className="space-y-4">
        {aircraftConfigs?.map((config: any) => (
          <div key={config.aircraftType} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg" data-testid={`config-${config.aircraftType}`}>
            <div className="flex items-center space-x-3">
              <Plane className="text-gray-600" size={20} />
              <span className="font-medium text-gray-800">{config.aircraftType}</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Label className="text-sm text-gray-600">Trucks:</Label>
                <Input
                  type="number"
                  value={configs[config.aircraftType]?.trucks ?? config.trucksRequired}
                  onChange={(e) => handleConfigChange(config.aircraftType, 'trucks', parseInt(e.target.value))}
                  className="w-16 text-center"
                  min="1"
                  max="10"
                  data-testid={`input-trucks-${config.aircraftType}`}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Label className="text-sm text-gray-600">Staff:</Label>
                <Input
                  type="number"
                  value={configs[config.aircraftType]?.staff ?? config.staffRequired}
                  onChange={(e) => handleConfigChange(config.aircraftType, 'staff', parseInt(e.target.value))}
                  className="w-16 text-center"
                  min="1"
                  max="20"
                  data-testid={`input-staff-${config.aircraftType}`}
                />
              </div>
              <Button
                size="sm"
                onClick={() => handleSave(config.aircraftType)}
                disabled={!configs[config.aircraftType]}
                className="bg-green-500 hover:bg-green-600 text-white"
                data-testid={`button-save-${config.aircraftType}`}
              >
                <Check size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end mt-4">
        <div className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
          <Check size={16} />
          <span>Configuration Saved</span>
        </div>
      </div>
    </div>
  );
}
