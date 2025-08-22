import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Plus, Minus } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export default function StaffManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: staffSchedules, isLoading } = useQuery({
    queryKey: ['/api/staff-schedules'],
  });

  const updateStaffMutation = useMutation({
    mutationFn: async ({ shift, deicingCrew, supervisors }: { shift: string; deicingCrew: number; supervisors: number }) => {
      const response = await apiRequest('PATCH', `/api/staff-schedules/${shift}`, { deicingCrew, supervisors });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/staff-schedules'] });
    },
    onError: () => {
      toast({ title: "Failed to update staff schedule", variant: "destructive" });
    }
  });

  const adjustStaff = (shift: string, role: 'deicingCrew' | 'supervisors', delta: number) => {
    const schedule = staffSchedules?.find((s: any) => s.shift === shift);
    if (!schedule) return;

    const currentValue = schedule[role];
    const newValue = Math.max(1, currentValue + delta);
    
    updateStaffMutation.mutate({
      shift,
      deicingCrew: role === 'deicingCrew' ? newValue : schedule.deicingCrew,
      supervisors: role === 'supervisors' ? newValue : schedule.supervisors
    });
  };

  const shifts = [
    { id: 'morning', title: 'Morning Shift (06:00-14:00)', color: 'blue' },
    { id: 'afternoon', title: 'Afternoon Shift (14:00-22:00)', color: 'yellow' },
    { id: 'night', title: 'Night Shift (22:00-06:00)', color: 'purple' }
  ];

  if (isLoading) {
    return <div className="bg-white rounded-xl p-4 shadow-lg">Loading...</div>;
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="staff-management">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Staff Resource Management</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {shifts.map((shift) => {
          const schedule = staffSchedules?.find((s: any) => s.shift === shift.id);
          if (!schedule) return null;

          return (
            <div 
              key={shift.id} 
              className={`p-4 bg-${shift.color}-50 rounded-lg`}
              data-testid={`shift-${shift.id}`}
            >
              <h4 className="font-medium text-gray-800 mb-3">{shift.title}</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Deicing Crew</span>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => adjustStaff(shift.id, 'deicingCrew', -1)}
                      className="w-6 h-6 p-0 bg-red-500 text-white border-red-500 hover:bg-red-600"
                      data-testid={`button-decrease-crew-${shift.id}`}
                    >
                      <Minus size={12} />
                    </Button>
                    <span className="w-8 text-center" data-testid={`text-crew-count-${shift.id}`}>
                      {schedule.deicingCrew}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => adjustStaff(shift.id, 'deicingCrew', 1)}
                      className="w-6 h-6 p-0 bg-green-500 text-white border-green-500 hover:bg-green-600"
                      data-testid={`button-increase-crew-${shift.id}`}
                    >
                      <Plus size={12} />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Supervisors</span>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => adjustStaff(shift.id, 'supervisors', -1)}
                      className="w-6 h-6 p-0 bg-red-500 text-white border-red-500 hover:bg-red-600"
                      data-testid={`button-decrease-supervisors-${shift.id}`}
                    >
                      <Minus size={12} />
                    </Button>
                    <span className="w-8 text-center" data-testid={`text-supervisors-count-${shift.id}`}>
                      {schedule.supervisors}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => adjustStaff(shift.id, 'supervisors', 1)}
                      className="w-6 h-6 p-0 bg-green-500 text-white border-green-500 hover:bg-green-600"
                      data-testid={`button-increase-supervisors-${shift.id}`}
                    >
                      <Plus size={12} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
