import React from 'react';

interface MenuItem {
  id: string;
  label: string;
  active?: boolean;
}

interface SidebarProps {
  menuItems: MenuItem[];
  onMenuClick?: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ menuItems, onMenuClick }) => {
  return (
    <aside className="w-60 bg-white border-r border-gray-200 py-5">
      <div className="px-5 pb-5 text-base font-bold text-primary">
        Neo-Accounting
      </div>
      <ul className="list-none">
        {menuItems.map((item) => (
          <li
            key={item.id}
            className={`
              px-5 py-3 cursor-pointer transition-colors duration-200
              ${item.active 
                ? 'bg-primary-light text-primary font-semibold border-l-3 border-primary' 
                : 'hover:bg-gray-50'
              }
            `}
            onClick={() => onMenuClick?.(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
};



