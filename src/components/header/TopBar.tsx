import { useState } from 'react';
import { Search, Bell, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

interface TopBarProps {
  className?: string;
  onSearch?: (query: string) => void;
}

/**
 * 顶部工具栏组件 - 包含搜索框、通知图标和用户头像
 * @param className - 额外的CSS类名
 * @param onSearch - 搜索回调函数
 */
export default function TopBar({ className, onSearch }: TopBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleTheme, isDark } = useTheme();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };
  
  return (
    <div className={cn(
      'flex h-14 items-center justify-between border-b border-gray-700 px-4',
      className
    )}>
      {/* 搜索框 */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md bg-[#3a3a3a] py-2 pl-10 pr-4 text-sm text-white placeholder-gray-400 outline-none focus:ring-1 focus:ring-[#007acc]"
          />
        </div>
      </form>
      
      {/* 右侧图标 */}
      <div className="flex items-center space-x-4">
        <button className="relative rounded-full p-1 text-gray-400 hover:bg-gray-700 hover:text-white">
          <Bell size={20} />
          <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-[#ff6b35]"></span>
        </button>
        
        <button 
          onClick={toggleTheme}
          className="rounded-full p-1 text-gray-400 hover:bg-gray-700 hover:text-white"
        >
          <span className="text-xs">{isDark ? '☀️' : '🌙'}</span>
        </button>
        
        <button className="rounded-full bg-gray-700 p-1 text-white hover:bg-gray-600">
          <User size={20} />
        </button>
      </div>
    </div>
  );
}