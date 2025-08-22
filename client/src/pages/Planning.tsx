import TruckStaffConfig from '@/components/Planning/TruckStaffConfig';
import LoadHeatmap from '@/components/Planning/LoadHeatmap';
import StaffManagement from '@/components/Planning/StaffManagement';

export default function Planning() {
  return (
    <div className="p-4 space-y-6" data-testid="planning-page">
      <TruckStaffConfig />
      <LoadHeatmap />
      <StaffManagement />
    </div>
  );
}
