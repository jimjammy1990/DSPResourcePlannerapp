import { useQuery } from '@tanstack/react-query';
import { mockHourlyData } from '@/lib/mockData';

export default function HourlyChart() {
  const { data: flights } = useQuery({
    queryKey: ['/api/flights'],
  });

  const calculateHourlyData = () => {
    if (!flights || flights.length === 0) {
      return mockHourlyData;
    }

    const hourCounts: Record<string, number> = {};
    const today = new Date().toDateString();
    
    flights
      .filter((f: any) => new Date(f.date).toDateString() === today)
      .forEach((f: any) => {
        const hour = f.departureTime.split(':')[0].padStart(2, '0');
        hourCounts[hour] = (hourCounts[hour] || 0) + 1;
      });

    return Array.from({ length: 12 }, (_, i) => {
      const hour = (6 + i).toString().padStart(2, '0');
      const flights = hourCounts[hour] || 0;
      let load: 'normal' | 'high' | 'critical' = 'normal';
      
      if (flights >= 15) load = 'critical';
      else if (flights >= 10) load = 'high';
      
      return { hour, flights, load };
    });
  };

  const hourlyData = calculateHourlyData();
  const maxFlights = Math.max(...hourlyData.map(d => d.flights), 1);

  const getBarColor = (load: string) => {
    switch (load) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      default: return 'bg-dsp-cyan';
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-lg" data-testid="hourly-chart">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Hourly Aircraft Count</h3>
      <div className="grid grid-cols-12 gap-2 h-32">
        {hourlyData.map((data, index) => {
          const height = (data.flights / maxFlights) * 100;
          return (
            <div key={data.hour} className="flex flex-col items-center space-y-1" data-testid={`hour-bar-${data.hour}`}>
              <div 
                className={`${getBarColor(data.load)} rounded-t w-full transition-all duration-300 hover:opacity-80`}
                style={{ height: `${height}%`, minHeight: '8px' }}
                title={`${data.hour}:00 - ${data.flights} flights`}
              ></div>
              <span className="text-xs text-gray-600 font-medium">{data.hour}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-center mt-4 space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-dsp-cyan rounded"></div>
          <span className="text-sm text-gray-600">Normal Load</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-orange-500 rounded"></div>
          <span className="text-sm text-gray-600">High Load</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-sm text-gray-600">Critical Load</span>
        </div>
      </div>
    </div>
  );
}
