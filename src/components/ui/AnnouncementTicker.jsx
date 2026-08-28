import { Bell } from 'lucide-react';
import { announcements } from '../../data/schoolInfo';

/**
 * Seamless CSS marquee ticker.
 * Doubles the content so there is no gap when looping.
 */
export default function AnnouncementTicker() {
  const text = announcements.join('  •  ');
  // Duplicate for seamless loop
  const doubled = `${text}  •  ${text}`;

  return (
    <div
      className="fixed top-16 md:top-20 left-0 right-0 z-40 bg-navy-900 text-white h-10 flex items-center overflow-hidden border-b-2 border-gold-500"
      role="marquee"
      aria-label="School announcements"
    >
      {/* Bell icon — fixed, not scrolling */}
      <div className="flex-shrink-0 flex items-center gap-2 bg-gold-500 text-navy-950 h-full px-4 font-semibold text-xs uppercase tracking-wider z-10">
        <Bell className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Notice</span>
      </div>

      {/* Scrolling track */}
      <div className="flex-1 overflow-hidden relative">
        <div className="ticker-track text-sm font-medium tracking-wide">
          <span className="px-6">{doubled}</span>
        </div>
      </div>
    </div>
  );
}
