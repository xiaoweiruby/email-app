import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';

interface MainLayoutProps {
  children: ReactNode;
  className?: string;
}

/**
 * 主布局组件 - 提供应用的基础布局结构
 * @param children - 子组件内容
 * @param className - 额外的CSS类名
 */
export default function MainLayout({ children, className }: MainLayoutProps) {
  const { isDark } = useTheme();
  
  return (
    <div className={cn(
      'min-h-screen w-full',
      isDark ? 'bg-[#1a1a1a] text-white' : 'bg-white text-gray-900',
      className
    )}>
      {children}
    </div>
  );
}