# PopX Mobile App - Deployment Guide

## 🚀 Deploy to Vercel

This project is ready to be deployed to Vercel. Follow these simple steps:

### Method 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy the project**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - What's your project's name? **popx-mobile-app** (or your preferred name)
   - In which directory is your code located? **./**
   - Want to override the settings? **N**

4. **Deploy to production**:
   ```bash
   vercel --prod
   ```

### Method 2: Deploy via Vercel Dashboard

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - PopX Mobile App"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to [Vercel Dashboard](https://vercel.com/)**

3. **Click "Add New Project"**

4. **Import your GitHub repository**

5. **Configure the project**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

6. **Click "Deploy"**

Your app will be live in a few minutes! 🎉

## 📱 Features

- ✅ Pixel-perfect mobile-centered design
- ✅ Seamless navigation between 4 pages
- ✅ Responsive layout
- ✅ Modern UI with smooth transitions
- ✅ Form validation
- ✅ Local storage for user data

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📄 Pages

1. **Welcome Page** (`/`) - Landing page with call-to-action buttons
2. **Create Account** (`/create-account`) - User registration form
3. **Login** (`/login`) - User authentication form
4. **Account Settings** (`/account-settings`) - User profile display

## 🎨 Design

The application features a mobile-first design with:
- Centered mobile frame (max-width: 420px)
- Clean, modern UI with purple accent color (#7c3aed)
- Smooth transitions and hover effects
- Bottom navigation bar for easy page switching
- Responsive form inputs with validation

## 🔧 Tech Stack

- **React 19** - UI library
- **Vite 7** - Build tool
- **React Router DOM 6** - Client-side routing
- **CSS3** - Styling with modern features
- **Vercel** - Hosting platform

