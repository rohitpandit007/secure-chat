# Aegis Chat Setup Guide

## Supabase Database Setup

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase-setup.sql`
4. Run the SQL script to create the messages table and set up Row Level Security

## Environment Variables

Make sure your `.env.local` file has:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Authentication Setup

The chat currently uses Supabase Auth. You'll need to:

1. Set up authentication in your Supabase project
2. Create a sign-up/sign-in flow (or use Supabase Auth UI)
3. Users need to be authenticated to send messages

## Testing the Chat

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/chat` in your browser

3. Make sure you're authenticated (you may need to create a login page first)

## Features

- ✅ Real-time messaging with Supabase Realtime
- ✅ Send button functionality
- ✅ Message history loading
- ✅ User avatars with initials
- ✅ Timestamp display
- ✅ Responsive chat UI
- ✅ Auto-scroll to latest message

## Next Steps

- Add authentication pages (sign up, sign in)
- Implement username-based registration (as per PRD)
- Add end-to-end encryption
- Create conversation/chat room functionality
- Add user profiles

