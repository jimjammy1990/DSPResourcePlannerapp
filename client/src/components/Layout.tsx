import { ReactNode } from 'react';
import BottomNavigation from './BottomNavigation';
import Watermark from './Watermark';
import { Radar, Bell, UserCircle } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-dsp-dark text-white font-inter">
      <Watermark />
      
      {/* Mobile Header */}
      <div className="bg-dsp-dark border-b border-gray-600 p-4 flex items-center justify-between" data-testid="header">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-dsp-cyan to-dsp-blue rounded-lg flex items-center justify-center">
            <Radar className="text-white text-lg" />
          </div>
          <h1 className="text-xl font-semibold text-white">DSP Resource Planner</h1>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-dsp-light-gray hover:text-white transition-colors" data-testid="button-notifications">
            <Bell size={20} />
          </button>
          <button className="p-2 text-dsp-light-gray hover:text-white transition-colors" data-testid="button-profile">
            <UserCircle size={20} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pb-20">
        {children}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
