# BlogHub - MERN Blogging Website with Admin Panel

A full-featured blogging platform built with React, Node.js/Express, and MongoDB.

## Features

### Public Features
- **Home Page**: Browse all published blogs with search functionality
- **Single Blog Page**: Read full blog content, view comments, and post new comments
- **User Authentication**: Register and login with secure JWT token storage
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Admin Features
- **Blog Management**: Create, edit, and delete blog posts
- **Comment Moderation**: View and delete comments
- **User Management**: View all registered users and their roles
- **Admin Dashboard**: Centralized control panel for all operations

## Project Structure

```
src/
├── api/                    # API service layer with Axios
│   ├── config.ts          # Axios configuration
│   ├── userAPI.ts         # User endpoints
│   ├── blogAPI.ts         # Blog endpoints
│   └── commentAPI.ts      # Comment endpoints
├── components/            # Reusable components
│   ├── Navbar.tsx         # Navigation bar
│   ├── Loading.tsx        # Loading spinner
│   └── Message.tsx        # Success/error messages
├── pages/                 # Page components
│   ├── Home.tsx          # Blog listing page
│   ├── SingleBlog.tsx    # Individual blog page
│   ├── Login.tsx         # Login page
│   ├── Register.tsx      # Registration page
│   └── admin/            # Admin section
│       ├── AdminDashboard.tsx
│       ├── AdminBlogManager.tsx
│       ├── AdminCommentManager.tsx
│       └── AdminUserManager.tsx
├── styles.css            # All CSS styling
├── App.tsx               # Main app component with routing
└── main.tsx              # Entry point
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- A running Node.js/Express/MongoDB backend

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Backend URL**

   Open `src/api/config.ts` and update the API base URL:
   ```typescript
   const API_BASE_URL = 'http://your-backend-url/api';
   ```

   Replace `http://localhost:5000/api` with your actual backend URL.

3. **Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## How to Use

### User Registration & Login

1. Click "Register" in the navbar
2. Fill in your name, email, and password
3. Click "Create Account"
4. Login with your credentials
5. Your name will appear in the navbar

### Browsing Blogs

1. Visit the home page to see all blogs
2. Use the search bar to filter blogs by title or content
3. Click "Read More" on any blog card to view the full content
4. On the blog page, scroll down to see comments

### Posting Comments

1. Login to your account (required)
2. Go to any blog page
3. Fill in the comment form
4. Click "Post Comment"
5. Your comment will appear below

### Admin Panel Access

1. Login with an admin account
2. Click "Admin Panel" in the navbar
3. Access three sections:
   - **Manage Blogs**: Create, edit, or delete blogs
   - **Manage Comments**: Delete inappropriate comments
   - **Manage Users**: View all registered users

#### Creating a Blog (Admin)
1. Go to "Manage Blogs"
2. Click "Add New Blog"
3. Fill in title, author, and content
4. Click "Create"

#### Editing a Blog (Admin)
1. Go to "Manage Blogs"
2. Click the edit icon next to the blog
3. Modify the content
4. Click "Update"

## API Integration

The application connects to these backend endpoints:

### User Routes
- `POST /userRegister` - Register new user
- `POST /login` - User login
- `GET /getUser` - Get all users
- `GET /getParticularUser/:id` - Get specific user
- `PUT /updateUser/:id` - Update user info

### Blog Routes
- `POST /blogCreate` - Create new blog
- `GET /getBlogs` - Get all blogs
- `GET /getSingleBlog/:id` - Get single blog
- `PUT /updateBlog/:id` - Update blog
- `DELETE /deleteBlog/:id` - Delete blog

### Comment Routes
- `POST /commentCreate` - Create comment
- `GET /getAllComments` - Get all comments
- `DELETE /deleteComment/:id` - Delete comment

## Authentication

- JWT tokens are stored in localStorage automatically after login
- Tokens are sent automatically with all API requests
- Admin routes are protected and only accessible to users with `role: 'admin'`

## Features Implemented

✓ User authentication (register/login)
✓ Blog search functionality
✓ Comment system with user attribution
✓ Admin dashboard with full CRUD operations
✓ Responsive mobile design
✓ Loading states for all API calls
✓ Error handling and user feedback
✓ Blog listing with pagination support
✓ Clean, modern UI with smooth transitions
✓ Protected admin routes

## Styling

- **CSS Framework**: Pure CSS (no external UI libraries)
- **Color Scheme**: Professional blue theme with neutral grays
- **Responsive**: Mobile-first design with breakpoints at 768px
- **Animations**: Smooth transitions and hover effects

## Troubleshooting

### Backend Connection Issues
- Ensure your Node.js backend is running
- Check the API base URL in `src/api/config.ts`
- Verify CORS is enabled on your backend

### Login Issues
- Ensure your credentials are correct
- Check if your backend is returning a JWT token
- Check browser console for network errors

### Admin Panel Not Showing
- Ensure your user account has `role: 'admin'`
- Logout and login again to refresh permissions

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run typecheck` - Check TypeScript types

## Technology Stack

- **Frontend**: React 18, React Router DOM 6, Lucide React (icons)
- **HTTP Client**: Axios
- **Language**: TypeScript
- **Build Tool**: Vite
- **CSS**: Pure CSS with custom styling
- **Storage**: Browser localStorage

## Performance

- Lazy loading of images
- Optimized bundle size (~74KB gzipped)
- Efficient re-rendering with React hooks
- Fast page navigation with React Router

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- Comments are associated with blog IDs and user names
- Admin accounts can manage all content
- Regular users can only delete their own comments
- All timestamps are automatically formatted for readability

## Support

For issues or questions about the application setup, please check the backend configuration first, then refer to the error messages displayed in the browser console.
