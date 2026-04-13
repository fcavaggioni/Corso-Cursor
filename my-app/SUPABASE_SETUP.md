# Supabase Setup Guide for Life Planner

## 🚀 Quick Setup Steps

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `life-planner` (or any name you prefer)
   - **Database Password**: Choose a strong password
   - **Region**: Choose the closest to your location
5. Click "Create new project"
6. Wait for the project to be ready (usually takes 1-2 minutes)

### 2. Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (looks like: `https://your-project-id.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

### 3. Update Environment Variables

1. Open the `.env.local` file in your project root
2. Replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4. Create the Database Table

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste the entire contents of `supabase-setup.sql` file
4. Click "Run" to execute the SQL

This will create:
- ✅ `experiences` table with all necessary columns
- ✅ Indexes for better performance
- ✅ Row Level Security (RLS) policies
- ✅ Automatic timestamp updates

### 5. Test Your Setup

1. Restart your development server:
   ```bash
   npm run dev
   ```
2. Go to `http://localhost:3000/dashboard`
3. Try adding a new experience
4. Check your Supabase dashboard → **Table Editor** → `experiences` to see your data

## 🔧 Troubleshooting

### Common Issues:

**"Missing Supabase environment variables"**
- Make sure your `.env.local` file has the correct values
- Restart your development server after updating environment variables

**"Failed to load experiences"**
- Check that your Supabase URL and API key are correct
- Verify the `experiences` table was created successfully
- Check the browser console for detailed error messages

**Database connection issues**
- Ensure your Supabase project is active (not paused)
- Check your internet connection
- Verify the project URL is accessible

## 🎉 You're All Set!

Your Life Planner now has:
- ✅ **Persistent storage** - Your experiences are saved in the cloud
- ✅ **Real-time sync** - Changes are immediately saved
- ✅ **Cross-device access** - Access your data from anywhere
- ✅ **Scalable database** - Handles thousands of experiences
- ✅ **Secure** - Row Level Security protects your data

## 🔐 Security Notes

- The current setup allows all operations (for simplicity)
- For production, consider adding user authentication
- The `anon` key is safe to use in client-side code
- Your database password is never exposed to the client

## 📊 Database Schema

The `experiences` table includes:
- `id` - Unique identifier (UUID)
- `title` - Experience title (required)
- `description` - Optional description
- `category` - One of: travel, learning, adventure, creative, health, social, career, other
- `status` - One of: planned, in-progress, completed
- `priority` - One of: low, medium, high
- `target_date` - Optional target completion date
- `created_at` - When the experience was added
- `completed_at` - When it was completed (if applicable)
- `updated_at` - Last modification time

Happy planning! 🌟
