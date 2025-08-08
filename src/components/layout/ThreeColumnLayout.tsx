import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ThreeColumnLayoutProps {
  leftSidebar: ReactNode;
  contactList: ReactNode;
  emailDetail: ReactNode;
  className?: string;
}

/**
 * 三栏布局组件 - 实现邮件应用的主要布局结构
 * @param leftSidebar - 左侧边栏内容（文件夹导航）
 * @param contactList - 中间栏内容（联系人列表）
 * @param emailDetail - 右侧栏内容（邮件详情）
 * @param className - 额外的CSS类名
 */
export default function ThreeColumnLayout({
  leftSidebar,
  contactList,
  emailDetail,
  className,
}: ThreeColumnLayoutProps) {
  return (
    <div className={cn('flex h-screen w-full overflow-hidden', className)}>
      {/* 左侧边栏 - 文件夹导航 */}
      <div className="w-64 flex-shrink-0 overflow-y-auto border-r border-gray-700 bg-[#2d2d2d]">
        {leftSidebar}
      </div>
      
      {/* 中间栏 - 联系人列表 */}
      <div className="w-80 flex-shrink-0 overflow-y-auto border-r border-gray-700 bg-[#1a1a1a]">
        {contactList}
      </div>
      
      {/* 右侧栏 - 邮件详情 */}
      <div className="flex-grow overflow-y-auto bg-[#1a1a1a]">
        {emailDetail}
      </div>
    </div>
  );
}