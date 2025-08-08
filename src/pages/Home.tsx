import { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';
import LeftSidebar from '@/components/sidebar/LeftSidebar';
import TopBar from '@/components/header/TopBar';
import ContactList from '@/components/contacts/ContactList';
import EmailDetail from '@/components/email/EmailDetail';
import { useEmailStore } from '@/store/emailStore';

/**
 * 主页组件 - 显示邮件应用的主界面
 */
export default function Home() {
  // 使用邮件状态管理
  const { 
    currentFolder, 
    contacts, 
    selectedContactId, 
    selectedEmail,
    setCurrentFolder,
    selectContact,
    starEmail,
    markEmailAsImportant,
    deleteEmail,
    searchEmails
  } = useEmailStore();
  
  // 处理文件夹变更
  const handleFolderChange = (folder: string) => {
    setCurrentFolder(folder);
  };
  
  // 处理联系人选择
  const handleContactSelect = (contactId: string) => {
    selectContact(contactId);
  };
  
  // 处理搜索
  const handleSearch = (query: string) => {
    searchEmails(query);
  };
  
  // 处理回复邮件
  const handleReply = (content: string) => {
    console.log('Reply:', content);
    // 在实际应用中，这里会调用API发送回复
  };
  
  return (
    <MainLayout>
      <ThreeColumnLayout
        leftSidebar={
          <LeftSidebar 
            activeFolder={currentFolder}
            onFolderChange={handleFolderChange}
          />
        }
        contactList={
          <>
            <TopBar onSearch={handleSearch} />
            <ContactList
              contacts={contacts}
              activeContactId={selectedContactId || undefined}
              onContactSelect={handleContactSelect}
            />
          </>
        }
        emailDetail={
          <EmailDetail
            email={selectedEmail || undefined}
            onReply={handleReply}
            onStar={() => selectedEmail && starEmail(selectedEmail.id)}
            onMarkImportant={() => selectedEmail && markEmailAsImportant(selectedEmail.id)}
            onDelete={() => selectedEmail && deleteEmail(selectedEmail.id)}
          />
        }
      />
    </MainLayout>
  );
}