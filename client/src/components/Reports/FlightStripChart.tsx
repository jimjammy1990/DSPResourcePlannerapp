import { Button } from '@/components/ui/button';
import { FileText, Download } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

const mockTableData = [
  { time: '06:00', mon: 2, tue: 1, wed: 3, thu: 2, fri: 4, sat: 1, sun: 0, total: 13 },
  { time: '08:00', mon: 5, tue: 4, wed: 6, thu: 5, fri: 7, sat: 3, sun: 2, total: 32 },
  { time: '14:00', mon: 9, tue: 8, wed: 10, thu: 9, fri: 11, sat: 6, sun: 4, total: 57 },
  { time: '16:00', mon: 6, tue: 5, wed: 7, thu: 6, fri: 8, sat: 4, sun: 3, total: 39 },
];

export default function FlightStripChart() {
  const { toast } = useToast();

  const handleExport = async (format: string) => {
    try {
      const response = await fetch(`/api/export/${format}`);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `flight-report.${format}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast({ title: `Report exported as ${format.toUpperCase()}` });
      } else {
        throw new Error('Export failed');
      }
    } catch (error) {
      toast({ title: `Failed to export ${format.toUpperCase()}`, variant: "destructive" });
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="flight-strip-chart">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Interactive Flight Strip Analysis</h3>
        <div className="flex space-x-2">
          <Button
            size="sm"
            onClick={() => handleExport('xlsx')}
            className="bg-green-500 text-white hover:bg-green-600"
            data-testid="button-export-xlsx"
          >
            <FileText className="mr-1" size={14} />
            .xlsx
          </Button>
          <Button
            size="sm"
            onClick={() => handleExport('csv')}
            className="bg-blue-500 text-white hover:bg-blue-600"
            data-testid="button-export-csv"
          >
            <Download className="mr-1" size={14} />
            .csv
          </Button>
          <Button
            size="sm"
            onClick={() => handleExport('xlsm')}
            className="bg-purple-500 text-white hover:bg-purple-600"
            data-testid="button-export-xlsm"
          >
            <FileText className="mr-1" size={14} />
            .xlsm
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Time</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Mon</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Tue</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Wed</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Thu</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Fri</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Sat</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Sun</th>
              <th className="border border-gray-300 p-2 text-left text-sm font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {mockTableData.map((row, index) => (
              <tr key={row.time} className="hover:bg-gray-50" data-testid={`table-row-${index}`}>
                <td className="border border-gray-300 p-2 text-sm font-medium">{row.time}</td>
                <td className={`border border-gray-300 p-2 text-sm ${row.mon > 8 ? 'bg-red-100' : ''}`}>{row.mon}</td>
                <td className={`border border-gray-300 p-2 text-sm ${row.tue > 8 ? 'bg-red-100' : ''}`}>{row.tue}</td>
                <td className={`border border-gray-300 p-2 text-sm ${row.wed > 8 ? 'bg-red-100' : ''}`}>{row.wed}</td>
                <td className={`border border-gray-300 p-2 text-sm ${row.thu > 8 ? 'bg-red-100' : ''}`}>{row.thu}</td>
                <td className={`border border-gray-300 p-2 text-sm ${row.fri > 8 ? 'bg-red-100' : ''}`}>{row.fri}</td>
                <td className="border border-gray-300 p-2 text-sm">{row.sat}</td>
                <td className="border border-gray-300 p-2 text-sm">{row.sun}</td>
                <td className={`border border-gray-300 p-2 text-sm font-semibold ${row.total > 50 ? 'bg-red-200' : 'bg-blue-50'}`}>
                  {row.total}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-200 font-semibold">
              <td className="border border-gray-300 p-2 text-sm">Total</td>
              <td className="border border-gray-300 p-2 text-sm">22</td>
              <td className="border border-gray-300 p-2 text-sm">18</td>
              <td className="border border-gray-300 p-2 text-sm">26</td>
              <td className="border border-gray-300 p-2 text-sm">22</td>
              <td className="border border-gray-300 p-2 text-sm">30</td>
              <td className="border border-gray-300 p-2 text-sm">14</td>
              <td className="border border-gray-300 p-2 text-sm">9</td>
              <td className="border border-gray-300 p-2 text-sm bg-blue-200">141</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
