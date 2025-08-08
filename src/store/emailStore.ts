import { create } from 'zustand';
import { getContactsByFolder, getEmailById, mockContacts } from '@/lib/mockData';
import { Contact } from '@/components/contacts/ContactList';
import { Email } from '@/components/email/EmailDetail';

interface EmailState {
  // 当前选中的文件夹
  currentFolder: string;
  // 当前文件夹下的联系人列表
  contacts: Contact[];
  // 当前选中的联系人ID
  selectedContactId: string | null;
  // 当前选中的邮件
  selectedEmail: Email | null;
  // 搜索查询
  searchQuery: string;
  
  // 操作方法
  setCurrentFolder: (folder: string) => void;
  selectContact: (contactId: string) => void;
  starEmail: (emailId: string) => void;
  markEmailAsImportant: (emailId: string) => void;
  deleteEmail: (emailId: string) => void;
  setSearchQuery: (query: string) => void;
  searchEmails: (query: string) => void;
}

/**
 * 邮件应用状态管理
 */
export const useEmailStore = create<EmailState>((set, get) => ({
  // 初始状态
  currentFolder: 'inbox',
  contacts: getContactsByFolder('inbox'),
  selectedContactId: null,
  selectedEmail: null,
  searchQuery: '',
  
  // 设置当前文件夹
  setCurrentFolder: (folder: string) => {
    set({
      currentFolder: folder,
      contacts: getContactsByFolder(folder),
      selectedContactId: null,
      selectedEmail: null,
    });
  },
  
  // 选择联系人/邮件
  selectContact: (contactId: string) => {
    const email = getEmailById(contactId);
    set({
      selectedContactId: contactId,
      selectedEmail: email || null,
    });
  },
  
  // 标记邮件为星标
  starEmail: (emailId: string) => {
    // 在实际应用中，这里会调用API
    // 这里仅做模拟状态更新
    const { selectedEmail } = get();
    if (selectedEmail && selectedEmail.id === emailId) {
      set({
        selectedEmail: {
          ...selectedEmail,
          starred: !selectedEmail.starred,
        },
      });
    }
  },
  
  // 标记邮件为重要
  markEmailAsImportant: (emailId: string) => {
    // 在实际应用中，这里会调用API
    // 这里仅做模拟状态更新
    const { selectedEmail } = get();
    if (selectedEmail && selectedEmail.id === emailId) {
      set({
        selectedEmail: {
          ...selectedEmail,
          important: !selectedEmail.important,
        },
      });
    }
  },
  
  // 删除邮件
  deleteEmail: (emailId: string) => {
    // 在实际应用中，这里会调用API
    // 这里仅做模拟状态更新
    const { selectedContactId, currentFolder } = get();
    if (selectedContactId === emailId) {
      set({
        selectedContactId: null,
        selectedEmail: null,
        contacts: getContactsByFolder(currentFolder).filter(c => c.id !== emailId),
      });
    }
  },
  
  // 设置搜索查询
  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },
  
  // 搜索邮件
  searchEmails: (query: string) => {
    if (!query.trim()) {
      const { currentFolder } = get();
      set({
        contacts: getContactsByFolder(currentFolder),
        searchQuery: '',
      });
      return;
    }
    
    // 简单的本地搜索实现
    const lowercaseQuery = query.toLowerCase();
    const filteredContacts = mockContacts.filter(
      contact =>
        contact.name.toLowerCase().includes(lowercaseQuery) ||
        contact.email.toLowerCase().includes(lowercaseQuery) ||
        contact.subject.toLowerCase().includes(lowercaseQuery) ||
        contact.preview.toLowerCase().includes(lowercaseQuery)
    );
    
    set({
      contacts: filteredContacts,
      searchQuery: query,
      selectedContactId: null,
      selectedEmail: null,
    });
  },
}));