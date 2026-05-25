# UserHub - Secure User Management System

A modern, production-ready user management system built with React, TypeScript, and Supabase. Features secure authentication, role-based access control, profile management, and comprehensive CRUD operations.

## Features

### Authentication & Security
- **Secure Authentication**: Email/password authentication with industry-standard security
- **Password Hashing**: Passwords are automatically encrypted by Supabase Auth
- **Session Management**: Secure session handling with automatic token refresh
- **Row-Level Security**: Database-level security ensuring users can only access authorized data
- **Input Validation**: Client-side and server-side validation
- **SQL Injection Prevention**: Parameterized queries through Supabase client

### User Management
- **User Registration**: Create new accounts with validation
- **User Login/Logout**: Secure authentication flow
- **Profile Management**: Edit profile information with profile picture upload
- **Password Requirements**: Minimum 8 characters, 1 uppercase, 1 number

### Admin Features
- **Role-Based Access Control**: User and Admin roles
- **User Management Dashboard**: View, edit, and delete users
- **Role Assignment**: Change user roles (User/Admin)
- **User Search**: Search users by name or email

### User Interface
- **Modern Design**: Clean, professional interface with smooth animations
- **Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Accessible**: Built with accessibility best practices
- **Stock Images**: Beautiful imagery from Pexels

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Build Tool**: Vite

## Database Schema

### Tables

#### `profiles`
Extended user information linked to Supabase Auth users.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key, references auth.users |
| email | text | User's email address |
| full_name | text | User's display name |
| avatar_url | text | Profile picture URL |
| role | text | 'user' or 'admin' |
| created_at | timestamp | Account creation date |
| updated_at | timestamp | Last update timestamp |

## Security Features

### Row Level Security (RLS)
All tables have RLS enabled with restrictive policies:

- **Users can view all profiles** - For display purposes
- **Users can update own profile** - Users manage their own data
- **Users can insert own profile** - Automatic on signup
- **Admins can update all profiles** - Full management access
- **Admins can delete profiles** - User deletion capability

### Storage Security
Avatar uploads are secured with:
- File size validation (max 2MB)
- File type validation (JPEG, PNG, WebP only)
- User-specific storage paths
- RLS policies on storage bucket

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd userhub
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file with:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

4. Run the development server:
```bash
npm run dev
```

### Setting Up an Admin User

The first user must be manually granted admin access:

1. Sign up for an account through the application
2. In Supabase Dashboard, go to Table Editor > profiles
3. Find your user record
4. Change the `role` from 'user' to 'admin'

After this, you can manage roles through the Admin panel in the application.

## Project Structure

```
src/
├── components/
│   └── Layout.tsx          # Main layout with navigation
├── hooks/
│   ├── useAuth.tsx        # Authentication hook and context
│   └── useUsers.ts        # User management hook for admin
├── lib/
│   ├── supabase.ts        # Supabase client
│   └── storage.ts         # Avatar upload functions
├── pages/
│   ├── HomePage.tsx       # Landing page
│   ├── LoginPage.tsx      # Login form
│   ├── RegisterPage.tsx   # Registration form
│   ├── DashboardPage.tsx  # User profile management
│   └── AdminPage.tsx      # Admin user management
├── types/
│   └── database.ts        # TypeScript type definitions
├── App.tsx                # Main app with routing
├── main.tsx               # Entry point
└── index.css              # Global styles
```

## Database Migrations

The database schema is managed through Supabase migrations:

1. `001_initial_schema` - Creates profiles table with triggers
2. `002_admin_functions` - Adds admin functions and policies
3. `003_avatar_storage` - Sets up storage bucket for avatars

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Key Implementation Details

### Automatic Profile Creation
When a user signs up, a profile is automatically created via database trigger:

```sql
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### Role-Based Access
The `is_admin()` function checks user role:

```sql
CREATE FUNCTION is_admin() RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;
```

### Profile Picture Upload
Avatars are stored with user-specific paths:
- File path: `{user_id}/{timestamp}.{extension}`
- Public URLs generated automatically
- Old avatars deleted on upload

## Security Best Practices Implemented

1. **Parameterized Queries**: All database queries use Supabase client, preventing SQL injection
2. **Row-Level Security**: Database enforces access control
3. **Password Encryption**: Handled by Supabase Auth with bcrypt
4. **Session Management**: Secure JWT-based sessions with auto-refresh
5. **Input Sanitization**: All inputs validated before database operations
6. **CORS Protection**: Configured through Supabase
7. **File Upload Security**: Size and type restrictions enforced

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
