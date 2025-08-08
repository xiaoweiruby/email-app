import { cn } from '@/lib/utils';

// 联系人数据接口
export interface Contact {
  id: string;
  name: string;
  email: string;
  subject: string;
  preview: string;
  time: string;
  read: boolean;
  starred: boolean;
  important: boolean;
}

interface ContactItemProps {
  contact: Contact;
  active: boolean;
  onClick: () => void;
}

/**
 * 联系人项组件 - 显示单个联系人/邮件信息
 */
function ContactItem({ contact, active, onClick }: ContactItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full flex-col border-b border-gray-700 p-3 text-left transition-colors',
        active ? 'bg-gray-800' : 'hover:bg-gray-800/50'
      )}
    >
      <div className="flex items-center gap-3">
        <div className="relative h-8 w-8 flex-shrink-0">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-gray-700 text-sm font-medium text-white">
            {contact.name.charAt(0)}
          </div>
          {!contact.read && (
            <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-[#007acc]"></span>
          )}
        </div>
        
        <div className="flex-grow overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="font-medium text-white">{contact.name}</span>
            <span className="text-xs text-gray-400">{contact.time}</span>
          </div>
          
          <div className="mt-1 truncate text-sm text-gray-300">
            {contact.subject}
          </div>
          
          <div className="mt-1 truncate text-xs text-gray-400">
            {contact.preview}
          </div>
        </div>
      </div>
    </button>
  );
}

interface ContactListProps {
  contacts: Contact[];
  activeContactId?: string;
  onContactSelect: (contactId: string) => void;
  className?: string;
}

/**
 * 联系人列表组件 - 显示邮件发送者列表
 * @param contacts - 联系人数据数组
 * @param activeContactId - 当前选中的联系人ID
 * @param onContactSelect - 联系人选择回调函数
 * @param className - 额外的CSS类名
 */
export default function ContactList({
  contacts,
  activeContactId,
  onContactSelect,
  className,
}: ContactListProps) {
  return (
    <div className={cn('flex h-full flex-col', className)}>
      <div className="flex items-center justify-between border-b border-gray-700 px-4 py-3">
        <h2 className="text-lg font-medium text-white">联系人</h2>
        <span className="text-sm text-gray-400">{contacts.length} 封邮件</span>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              active={contact.id === activeContactId}
              onClick={() => onContactSelect(contact.id)}
            />
          ))
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            没有邮件
          </div>
        )}
      </div>
    </div>
  );
}