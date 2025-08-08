import { cn } from '@/lib/utils';
import { Inbox, Star, AlertCircle, FileText, Trash, Home, Users, BarChart } from 'lucide-react';

interface FolderItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  count?: number;
  onClick?: () => void;
}

/**
 * 文件夹项组件 - 显示单个邮箱文件夹
 */
function FolderItem({ icon, label, active = false, count, onClick }: FolderItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
        active
          ? 'bg-[#007acc] text-white'
          : 'text-gray-300 hover:bg-gray-700/50'
      )}
    >
      <span className="text-lg">{icon}</span>
      <span className="flex-grow text-left">{label}</span>
      {count !== undefined && count > 0 && (
        <span className="rounded-full bg-gray-700 px-2 py-0.5 text-xs">
          {count}
        </span>
      )}
    </button>
  );
}

interface LeftSidebarProps {
  className?: string;
  activeFolder?: string;
  onFolderChange?: (folder: string) => void;
}

/**
 * 左侧边栏组件 - 显示邮箱文件夹导航
 * @param className - 额外的CSS类名
 * @param activeFolder - 当前激活的文件夹
 * @param onFolderChange - 文件夹变更回调函数
 */
export default function LeftSidebar({ 
  className,
  activeFolder = 'inbox',
  onFolderChange 
}: LeftSidebarProps) {
  const handleFolderClick = (folder: string) => {
    onFolderChange?.(folder);
  };

  return (
    <div className={cn('flex h-full flex-col', className)}>
      {/* 顶部标题 */}
      <div className="flex items-center px-4 py-3">
        <h1 className="text-xl font-semibold text-white">Mailbox</h1>
      </div>
      
      <div className="border-b border-gray-700 mx-3 mb-3"></div>
      
      {/* 文件夹列表 */}
      <nav className="flex-1 space-y-1 px-3">
        <FolderItem
          icon={<Inbox size={18} />}
          label="收件箱"
          active={activeFolder === 'inbox'}
          count={3}
          onClick={() => handleFolderClick('inbox')}
        />
        <FolderItem
          icon={<Star size={18} />}
          label="已加星标"
          active={activeFolder === 'starred'}
          count={1}
          onClick={() => handleFolderClick('starred')}
        />
        <FolderItem
          icon={<AlertCircle size={18} />}
          label="重要"
          active={activeFolder === 'important'}
          count={2}
          onClick={() => handleFolderClick('important')}
        />
        <FolderItem
          icon={<FileText size={18} />}
          label="草稿"
          active={activeFolder === 'draft'}
          onClick={() => handleFolderClick('draft')}
        />
        <FolderItem
          icon={<Trash size={18} />}
          label="垃圾箱"
          active={activeFolder === 'trash'}
          onClick={() => handleFolderClick('trash')}
        />
      </nav>
      
      {/* 底部导航图标 */}
      <div className="mt-auto border-t border-gray-700 p-3">
        <div className="flex justify-around">
          <button className="p-2 text-gray-400 hover:text-white">
            <Home size={20} />
          </button>
          <button className="p-2 text-gray-400 hover:text-white">
            <Users size={20} />
          </button>
          <button className="p-2 text-gray-400 hover:text-white">
            <BarChart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}