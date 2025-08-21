# Clay Gendron's Personal Website

A modern personal website built with the T3 stack featuring a clean, Notion-inspired design with dark/light mode functionality and a full-featured blog system with admin capabilities.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js with GitHub OAuth
- **API**: tRPC for type-safe APIs
- **State Management**: TanStack Query (React Query)
- **UI Components**: Lucide React icons
- **Theme**: next-themes for dark/light mode
- **Markdown**: marked for blog content rendering

## ✨ Features

### 🏠 Core Pages
- **Home Page**: Personal introduction with skills showcase
- **Resume Page**: Complete professional experience and education
- **Blog System**: Public blog with tile layout and modal reading experience
- **Admin Panel**: Full CRUD operations for blog management

### 🔐 Authentication & Security
- GitHub OAuth integration
- Admin-only access to blog management
- Protected API endpoints with role-based authorization
- Secure session management

### 🎨 Design & UX
- Responsive design (mobile-first)
- Dark/light mode with system preference detection
- Clean, Notion-inspired aesthetic
- Accessible design with ARIA labels and skip links
- Professional typography with Geist font family

### 📝 Blog Features
- **Public Features**: Tile/card layout, modal reading, pinned posts, markdown rendering
- **Admin Features**: Create/edit/delete posts, pin/unpin, draft/publish workflow, slug generation

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/ClayGendron/clay_website_test.git
cd clay_website_test
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory:

```bash
# Database
DATABASE_URL="file:./prisma/dev.db"

# NextAuth.js Configuration
NEXTAUTH_SECRET="your-super-secret-key-here-change-in-production"
NEXTAUTH_URL="http://localhost:3000"

# GitHub OAuth (get these from your GitHub OAuth app)
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
```

### 4. Set Up GitHub OAuth

1. Go to GitHub.com → Settings → Developer settings → OAuth Apps
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name**: `Your Website Name`
   - **Homepage URL**: `http://localhost:3000` (for development)
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Copy the Client ID and Client Secret to your `.env.local` file

### 5. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Seed database with sample blog posts
npm run db:seed
```

### 6. Configure Admin Access
Update the admin configuration in `src/server/auth.ts`:

```typescript
// Admin users - replace with your GitHub details
const ADMIN_EMAILS = ["your-email@example.com"];
const ADMIN_GITHUB_USERNAMES = ["YourGitHubUsername"];
```

### 7. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see your website!

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production  
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:seed      # Seed database with sample posts
npm test             # Run tests
npm test:watch       # Run tests in watch mode
npm test:coverage    # Run tests with coverage
```

## 📚 Usage

### First Time Setup
1. **Sign in with GitHub** to create your user account
2. **Access Admin Panel** at `/blog/admin` (only visible when logged in as admin)
3. **Create Blog Posts** using the markdown editor
4. **Customize Content** by editing the sample posts or creating new ones

### Blog Management
- **Create Posts**: Use the admin panel to write new blog posts in Markdown
- **Pin Important Posts**: Featured posts appear first on the blog page
- **Draft/Publish**: Save drafts and publish when ready
- **SEO-Friendly URLs**: Automatic slug generation from titles

### Customization
- **Personal Info**: Update content in `src/app/page.tsx` and `src/app/resume/page.tsx`
- **Styling**: Modify `src/app/globals.css` for global styles
- **Colors**: Tailwind classes throughout components for easy theming
- **Profile Picture**: Replace `public/profile.jpg` with your photo

## 🚀 Deployment

### Environment Variables for Production
```bash
# Use absolute database path for production
DATABASE_URL="file:/path/to/your/production/database.db"

# Generate a secure secret (use openssl rand -base64 32)
NEXTAUTH_SECRET="your-production-secret"

# Your production URL
NEXTAUTH_URL="https://yourdomain.com"

# GitHub OAuth (same as development)
GITHUB_CLIENT_ID="your-client-id"
GITHUB_CLIENT_SECRET="your-client-secret"
```

### Deployment Platforms
- **Vercel**: Zero-config deployment with Next.js
- **Netlify**: Static site generation support
- **Railway**: Database and app hosting
- **DigitalOcean App Platform**: Full-stack deployment

### Database Considerations
- **Development**: SQLite (included)
- **Production**: Consider PostgreSQL or MySQL for better concurrent access
- **Backup**: Regular database backups recommended for production

## 🔒 Security Features

- **Authentication**: Secure GitHub OAuth integration
- **Authorization**: Admin-only access to management features
- **CSRF Protection**: Built-in with NextAuth.js
- **Input Validation**: Zod schemas for all API endpoints
- **Sanitized Markdown**: Safe rendering of user content
- **Environment Variables**: Credentials secured and not committed to git

## 🧪 Testing

The project includes:
- **Unit Tests**: Jest with Testing Library
- **Component Tests**: React component testing
- **Utility Tests**: Helper function validation
- **Type Safety**: TypeScript strict mode

Run tests:
```bash
npm test              # Run all tests
npm run test:watch    # Watch mode for development
npm run test:coverage # Generate coverage report
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (auth, tRPC)
│   ├── blog/              # Blog pages and admin
│   ├── resume/            # Resume page
│   └── layout.tsx         # Root layout with providers
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── ui/                # UI components (theme toggle, etc.)
│   └── navigation.tsx     # Main navigation
├── lib/                   # Utilities and configurations
│   ├── api.ts             # tRPC client
│   ├── db.ts              # Prisma client
│   ├── markdown.ts        # Markdown utilities
│   └── providers.tsx      # React providers
├── server/                # tRPC server setup
│   ├── api/               # tRPC routers
│   └── auth.ts            # NextAuth configuration
└── __tests__/             # Test files
```

## 🤝 Contributing

This is a personal website, but suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is for personal use. Feel free to use it as inspiration for your own website.

## 🙋 Support

If you have questions or need help setting up your own version:
- Check the [Issues](https://github.com/ClayGendron/clay_website_test/issues) page
- Review the configuration files
- Ensure all environment variables are set correctly

## 🔮 Future Enhancements

Potential improvements for the future:
- Image upload functionality for blog posts
- Full-text search for blog content
- Comment system for blog posts
- Email notifications for new posts
- Analytics and monitoring integration
- Additional OAuth providers
- Multi-language support

---

**Built with ❤️ by Clay Gendron**