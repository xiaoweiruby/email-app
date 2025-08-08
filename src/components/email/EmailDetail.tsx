import { cn } from '@/lib/utils';
import { Reply, Forward, Star, AlertCircle, Trash, MoreHorizontal, Paperclip, Send } from 'lucide-react';
import { useState } from 'react';

// 邮件数据接口
export interface Email {
  id: string;
  from: {
    name: string;
    email: string;
  };
  to: string[];
  subject: string;
  content: string;
  time: string;
  starred: boolean;
  important: boolean;
}

interface EmailDetailProps {
  email?: Email;
  className?: string;
  onReply?: (content: string) => void;
  onStar?: () => void;
  onMarkImportant?: () => void;
  onDelete?: () => void;
}

/**
 * 邮件详情组件 - 显示选中邮件的完整内容
 * @param email - 邮件数据
 * @param className - 额外的CSS类名
 * @param onReply - 回复邮件回调函数
 * @param onStar - 标记星标回调函数
 * @param onMarkImportant - 标记重要回调函数
 * @param onDelete - 删除邮件回调函数
 */
export default function EmailDetail({
  email,
  className,
  onReply,
  onStar,
  onMarkImportant,
  onDelete,
}: EmailDetailProps) {
  const [replyContent, setReplyContent] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  
  const handleReply = () => {
    setIsReplying(true);
  };
  
  const handleSendReply = () => {
    if (replyContent.trim()) {
      onReply?.(replyContent);
      setReplyContent('');
      setIsReplying(false);
    }
  };
  
  if (!email) {
    return (
      <div className="flex h-full items-center justify-center text-gray-400">
        选择一封邮件查看详情
      </div>
    );
  }
  
  return (
    <div className={cn('flex h-full flex-col', className)}>
      {/* 邮件主题 */}
      <div className="flex items-center justify-between border-b border-gray-700 px-6 py-4">
        <h1 className="text-xl font-medium text-white">{email.subject}</h1>
        <div className="flex items-center space-x-2">
          <button 
            onClick={onStar}
            className={cn(
              'rounded p-1 hover:bg-gray-700',
              email.starred ? 'text-yellow-400' : 'text-gray-400 hover:text-white'
            )}
          >
            <Star size={18} />
          </button>
          <button 
            onClick={onMarkImportant}
            className={cn(
              'rounded p-1 hover:bg-gray-700',
              email.important ? 'text-[#ff6b35]' : 'text-gray-400 hover:text-white'
            )}
          >
            <AlertCircle size={18} />
          </button>
          <button 
            onClick={onDelete}
            className="rounded p-1 text-gray-400 hover:bg-gray-700 hover:text-white"
          >
            <Trash size={18} />
          </button>
          <button className="rounded p-1 text-gray-400 hover:bg-gray-700 hover:text-white">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>
      
      {/* 发件人信息 */}
      <div className="flex items-center border-b border-gray-700 px-6 py-4">
        <div className="h-10 w-10 flex-shrink-0">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-gray-700 text-sm font-medium text-white">
            {email.from.name.charAt(0)}
          </div>
        </div>
        
        <div className="ml-4">
          <div className="flex items-center">
            <span className="font-medium text-white">{email.from.name}</span>
            <span className="ml-2 text-sm text-gray-400">&lt;{email.from.email}&gt;</span>
          </div>
          <div className="text-sm text-gray-400">
            发送至：{email.to.join(', ')}
          </div>
        </div>
        
        <div className="ml-auto text-sm text-gray-400">
          {email.time}
        </div>
      </div>
      
      {/* 邮件内容 */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="prose prose-invert max-w-none">
          {email.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
      
      {/* 回复区域 */}
      <div className="border-t border-gray-700 p-4">
        {isReplying ? (
          <div className="rounded-lg border border-gray-700 bg-gray-800 p-3">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="输入回复内容..."
              className="w-full resize-none bg-transparent p-2 text-white outline-none"
              rows={4}
            />
            <div className="mt-2 flex items-center justify-between">
              <button className="rounded p-2 text-gray-400 hover:text-white">
                <Paperclip size={18} />
              </button>
              <div className="space-x-2">
                <button 
                  onClick={() => setIsReplying(false)}
                  className="rounded-md px-3 py-1 text-sm text-gray-300 hover:bg-gray-700"
                >
                  取消
                </button>
                <button
                  onClick={handleSendReply}
                  className="rounded-md bg-[#007acc] px-3 py-1 text-sm text-white hover:bg-[#0066aa]"
                >
                  发送
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={handleReply}
              className="flex items-center rounded-md bg-gray-800 px-3 py-2 text-sm text-white hover:bg-gray-700"
            >
              <Reply size={16} className="mr-2" />
              回复
            </button>
            <button className="flex items-center rounded-md bg-gray-800 px-3 py-2 text-sm text-white hover:bg-gray-700">
              <Forward size={16} className="mr-2" />
              转发
            </button>
          </div>
        )}
      </div>
    </div>
  );
}