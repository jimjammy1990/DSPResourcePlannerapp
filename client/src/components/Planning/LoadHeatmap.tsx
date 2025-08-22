import { mockHeatmapData } from '@/lib/mockData';

export default function LoadHeatmap() {
  const getHeatmapColor = (flights: number, trucks: number) => {
    const ratio = flights / trucks;
    if (ratio > 1.5) return 'bg-red-400';
    if (ratio > 1.2) return 'bg-red-300';
    if (ratio > 1) return 'bg-yellow-400';
    if (ratio > 0.8) return 'bg-yellow-300';
    return 'bg-green-300';
  };

  const hours = ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17'];

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="load-heatmap">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Hourly Load Heatmap: Flights vs Trucks</h3>
      <div className="overflow-x-auto">
        <div className="grid grid-cols-13 gap-1 min-w-max">
          {/* Header */}
          <div className="text-xs font-medium text-gray-600 p-2">Hour</div>
          {hours.map(hour => (
            <div key={hour} className="text-xs font-medium text-gray-600 p-2">{hour}</div>
          ))}
          
          {/* Data rows */}
          {mockHeatmapData.map((dayData) => (
            <div key={dayData.day} className="contents">
              <div className="text-xs font-medium text-gray-600 p-2">{dayData.day}</div>
              {dayData.hourData.map((hourData) => (
                <div
                  key={`${dayData.day}-${hourData.hour}`}
                  className={`heatmap-cell ${getHeatmapColor(hourData.flights, hourData.trucks)} p-2 rounded text-center text-xs cursor-pointer`}
                  title={`${dayData.day} ${hourData.hour}:00 - ${hourData.flights} flights, ${hourData.trucks} trucks`}
                  data-testid={`heatmap-cell-${dayData.day}-${hourData.hour}`}
                >
                  {hourData.flights}/{hourData.trucks}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-center mt-4 space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-300 rounded"></div>
          <span className="text-sm text-gray-600">Under Capacity</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-yellow-400 rounded"></div>
          <span className="text-sm text-gray-600">At Capacity</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-400 rounded"></div>
          <span className="text-sm text-gray-600">Over Capacity</span>
        </div>
      </div>
    </div>
  );
}
