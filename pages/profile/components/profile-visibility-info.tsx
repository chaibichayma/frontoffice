import { UsersRound, Lock, Info, Eye } from 'lucide-react';

import { profileVisibilityData } from '../data/profile.data';
import { InfoBanner } from '../../../components/common/infobanner';

const visibilityIcons = {
  users: <UsersRound size={18} />,
  lock: <Lock size={18} />,
  info: <Info size={18} />,
};

export function ProfileVisibilityInfo() {
  return (
    <div className="w-full min-w-0 space-y-3">
      {/* SECTION TITLE */}
      <div className="flex items-center gap-2">
        <Eye size={19} className="shrink-0 text-[#29346F] dark:text-blue-400" />

        <h3 className="text-sm sm:text-base font-bold text-[#293B70] dark:text-white">
          Qui voit votre page ?
        </h3>
      </div>

      {/* VISIBILITY INFORMATION */}
      <div className="space-y-3 pl-0">
        {profileVisibilityData.map((item) => (
          <InfoBanner
            key={item.id}
            icon={visibilityIcons[item.icon]}
            message={item.message}
          />
        ))}
      </div>
    </div>
  );
}