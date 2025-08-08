import { Contact } from '@/components/contacts/ContactList';
import { Email } from '@/components/email/EmailDetail';

// 模拟联系人数据
export const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Paul',
    email: 'paul@github.com',
    subject: 'Trip to the Moon',
    preview: 'Hey Greg, Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    time: '10:30 AM',
    read: false,
    starred: false,
    important: false,
  },
  {
    id: '2',
    name: 'John',
    email: 'john@company.com',
    subject: 'Code Review Request',
    preview: 'Hi team, Please review the latest pull request for the authentication module...',
    time: 'Yesterday',
    read: true,
    starred: true,
    important: false,
  },
  {
    id: '3',
    name: 'Sarah',
    email: 'sarah@startup.io',
    subject: 'API Documentation Update',
    preview: 'Hello, I\'ve updated the API documentation with the new endpoints...',
    time: 'Yesterday',
    read: false,
    starred: false,
    important: true,
  },
  {
    id: '4',
    name: 'Clara',
    email: 'clara@tech.dev',
    subject: 'Weekly Sprint Planning',
    preview: 'Team, Here\'s the agenda for our sprint planning meeting tomorrow...',
    time: 'Monday',
    read: true,
    starred: false,
    important: false,
  },
  {
    id: '5',
    name: 'Steve',
    email: 'steve@framework.io',
    subject: 'New Component Library Release',
    preview: 'We\'ve just released v2.0 of our component library with several improvements...',
    time: 'Last week',
    read: true,
    starred: true,
    important: true,
  },
  {
    id: '6',
    name: 'Chris',
    email: 'chris@devteam.com',
    subject: 'Build Pipeline Issue',
    preview: 'The CI pipeline is failing on the main branch. I\'ve identified the issue...',
    time: 'Last week',
    read: true,
    starred: false,
    important: true,
  },
  {
    id: '7',
    name: 'Michelle',
    email: 'michelle@design.co',
    subject: 'UI Design Updates',
    preview: 'I\'ve uploaded the new design mockups for the dashboard. Please review...',
    time: '2 weeks ago',
    read: true,
    starred: false,
    important: false,
  },
];

// 模拟邮件数据
export const mockEmails: Record<string, Email> = {
  '1': {
    id: '1',
    from: {
      name: 'Paul',
      email: 'paul@github.com',
    },
    to: ['greg@devmail.pro'],
    subject: 'Trip to the Moon',
    content: `Hey Greg,

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eu dapibus est. Duis viverra, diam at porta feugiat, quam libero vehicula tortor, et porttitor eros est et mi nunc. Cras facilisis dictum lorem sit amet aliquam.

Auctor dapibus, viverra massa nec pellentesque.

Lorem ipsum dolor sit amet, consectetur adipiscing elit.

Regards,
Paul`,
    time: '10:30 AM',
    starred: false,
    important: false,
  },
  '2': {
    id: '2',
    from: {
      name: 'John',
      email: 'john@company.com',
    },
    to: ['team@devmail.pro'],
    subject: 'Code Review Request',
    content: `Hi team,

Please review the latest pull request for the authentication module. The changes include:

- JWT token implementation
- Password hashing improvements
- Session management updates

You can find the PR at: github.com/company/project/pull/42

The most significant change is in the token validation logic, where I've implemented a more robust expiration check that handles timezone differences correctly.

\`\`\`typescript
// Previous implementation
const isTokenValid = (token) => {
  const expiry = new Date(token.exp * 1000);
  return new Date() < expiry;
};

// New implementation
const isTokenValid = (token) => {
  const expiry = new Date(token.exp * 1000);
  const now = new Date();
  // Convert both to UTC for comparison
  return now.getTime() < expiry.getTime();
};
\`\`\`

Let me know if you have any questions.

Best,
John`,
    time: 'Yesterday',
    starred: true,
    important: false,
  },
  '3': {
    id: '3',
    from: {
      name: 'Sarah',
      email: 'sarah@startup.io',
    },
    to: ['dev@devmail.pro'],
    subject: 'API Documentation Update',
    content: `Hello,

I've updated the API documentation with the new endpoints. Please check the following:

- User authentication endpoints
- Email management APIs
- Real-time subscription methods

The docs are available in the project wiki.

Here's a sample of the new email sending endpoint:

\`\`\`
POST /api/emails

Request Body:
{
  "to": ["recipient@example.com"],
  "subject": "Hello",
  "content": "Email content here",
  "attachments": []
}

Response:
{
  "id": "email-uuid",
  "status": "queued"
}
\`\`\`

Please review and let me know if anything needs clarification.

Thanks,
Sarah`,
    time: 'Yesterday',
    starred: false,
    important: true,
  },
  '4': {
    id: '4',
    from: {
      name: 'Clara',
      email: 'clara@tech.dev',
    },
    to: ['team@devmail.pro'],
    subject: 'Weekly Sprint Planning',
    content: `Team,

Here's the agenda for our sprint planning meeting tomorrow:

1. Review of last sprint goals and achievements
2. Discussion of current blockers
3. Planning for the upcoming sprint
4. Assignment of tasks

Please come prepared with updates on your current tasks and any blockers you're facing.

Meeting link: meet.google.com/abc-defg-hij
Time: 10:00 AM PST

Regards,
Clara`,
    time: 'Monday',
    starred: false,
    important: false,
  },
  '5': {
    id: '5',
    from: {
      name: 'Steve',
      email: 'steve@framework.io',
    },
    to: ['developers@devmail.pro'],
    subject: 'New Component Library Release',
    content: `We've just released v2.0 of our component library with several improvements:

- 🚀 Performance optimizations for all components
- 🎨 New theming system with better dark mode support
- ♿ Improved accessibility across all components
- 📱 Better responsive behavior

To update, run:

\`\`\`bash
npm install @framework/components@2.0.0
\`\`\`

Breaking changes:

1. The \`Button\` component's \`variant\` prop now accepts \`'primary'\`, \`'secondary'\`, \`'outline'\` instead of \`'default'\`, \`'outline'\`, \`'text'\`
2. The \`ThemeProvider\` now requires a \`colorMode\` prop

Check the migration guide at docs.framework.io/migration-v2

Steve`,
    time: 'Last week',
    starred: true,
    important: true,
  },
  '6': {
    id: '6',
    from: {
      name: 'Chris',
      email: 'chris@devteam.com',
    },
    to: ['infra@devmail.pro'],
    subject: 'Build Pipeline Issue',
    content: `The CI pipeline is failing on the main branch. I've identified the issue:

The recent update to Node.js 18 in our Docker image is causing conflicts with some of our older dependencies.

Error log:
\`\`\`
Error: Cannot find module 'node:fs'
Require stack:
- /app/node_modules/some-package/index.js
- /app/src/server.js
\`\`\`

Temporary fix: I've pinned the Node.js version to 16 in the Dockerfile:

\`\`\`dockerfile
# Before
FROM node:18-alpine

# After
FROM node:16-alpine
\`\`\`

Long-term solution: We need to update the following dependencies:
- package-a (current: 1.2.3, required: >=2.0.0)
- package-b (current: 4.5.6, required: >=5.0.0)

I've created a ticket (INFRA-123) to track this work.

Chris`,
    time: 'Last week',
    starred: false,
    important: true,
  },
  '7': {
    id: '7',
    from: {
      name: 'Michelle',
      email: 'michelle@design.co',
    },
    to: ['frontend@devmail.pro'],
    subject: 'UI Design Updates',
    content: `I've uploaded the new design mockups for the dashboard. Please review them at the following link:

figma.com/file/abcdefg/Dashboard-Redesign

Key changes:

- New card-based layout for better information hierarchy
- Updated color scheme with better contrast ratios
- New data visualization components
- Improved mobile layouts

I've also attached the design system documentation with the updated color tokens and spacing guidelines.

Let me know your thoughts by Friday so we can finalize the designs next week.

Michelle`,
    time: '2 weeks ago',
    starred: false,
    important: false,
  },
};

// 按文件夹获取联系人
export function getContactsByFolder(folder: string): Contact[] {
  switch (folder) {
    case 'inbox':
      return mockContacts.filter(contact => !contact.starred && !contact.important);
    case 'starred':
      return mockContacts.filter(contact => contact.starred);
    case 'important':
      return mockContacts.filter(contact => contact.important);
    case 'draft':
      return [];
    case 'trash':
      return [];
    default:
      return mockContacts;
  }
}

// 获取邮件详情
export function getEmailById(id: string): Email | undefined {
  return mockEmails[id];
}