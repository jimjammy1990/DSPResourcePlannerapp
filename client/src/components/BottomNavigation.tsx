import { useLocation } from 'wouter';
import { BarChart3, Calendar, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3, path: '/dashboard' },
  { id: 'planning', label: 'Planning', icon: Calendar, path: '/planning' },
  { id: 'reports', label: 'Reports', icon: TrendingUp, path: '/reports' }
];

export default function BottomNavigation() {
  const [location, setLocation] = useLocation();

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location === '/' || location === '/dashboard';
    }
    return location === path;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg" data-testid="bottom-navigation">
      <div className="grid grid-cols-3 gap-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.path);
          
          return (
            <button
              key={tab.id}
              onClick={() => setLocation(tab.path)}
              className={cn(
                "flex flex-col items-center py-3 px-4 text-center transition-colors duration-200",
                active 
                  ? "text-dsp-cyan" 
                  : "text-gray-500 hover:text-dsp-cyan"
              )}
              data-testid={`tab-${tab.id}`}
            >
              <Icon size={20} className="mb-1" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
