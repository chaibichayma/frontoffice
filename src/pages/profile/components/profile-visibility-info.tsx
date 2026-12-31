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
  <InfoBanner
    icon={<Eye size={19} />}
    message="Qui voit votre page ?"
    iconClassName="!text-[#29346F] dark:!text-blue-400 [&>svg]:!size-[19px]"
    textClassName="!text-sm sm:!text-base !font-bold !leading-normal !text-[#293B70] dark:!text-white"
  />

  {/* VISIBILITY INFORMATION */}
  <div className="space-y-3">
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