# 🛡️ Aware - Cybersecurity Awareness Platform

<div align="center">

![Aware Banner](https://img.shields.io/badge/Aware-Security_Platform-teal?style=for-the-badge)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?style=flat-square&logo=mysql)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A modern, community-driven platform for sharing and learning about cybersecurity threats**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Database Setup](#-database-setup)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [API Routes](#-api-routes)
- [Usage](#-usage)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 About

**Aware** is a comprehensive cybersecurity awareness platform designed to help users learn about, share, and protect themselves against various online threats. The platform creates a community where users can report scams, share their experiences, and stay informed about trending cybersecurity threats.

### Why Aware?

- 🔍 **Real-time Threat Intelligence**: Stay updated with trending threats in your region
- 👥 **Community-Driven**: Learn from real experiences shared by other users
- 📊 **Interactive Analytics**: Visualize threat trends over time
- 🎓 **Educational Content**: Access tips and advice from security experts
- 🔒 **Privacy-Focused**: Control your data and privacy settings
- ♿ **Accessible**: Built with accessibility features for all users

---

## ✨ Features

### Core Features

- **📱 Social Feed**
  - Share cybersecurity stories, warnings, and tips
  - Like, comment, and engage with community posts
  - Filter by categories (Warning, Story, Tip)
  - Real-time search functionality

- **📈 Threat Trends Dashboard**
  - Track trending threats by time period (Week/Month/All Time)
  - Detailed threat breakdowns with protection tips
  - Visual statistics and analytics
  - Report suspicious threats

- **🔐 User Authentication**
  - Secure JWT-based authentication
  - Email and password login
  - Session management

- **⚙️ Comprehensive Settings**
  - **Privacy Controls**: Profile visibility, post visibility, contact preferences
  - **Notifications**: Customizable push and email notifications with quiet hours
  - **Feed Preferences**: Filter content types and threat categories
  - **Location & Language**: Multi-language support with localization
  - **Accessibility**: Text size, high contrast, screen reader support, color blind modes
  - **Experience Modes**: Professional or Engaging interface styles

- **🚨 Reporting System**
  - Report malicious posts
  - Report new threat types
  - Admin moderation system

- **🌓 Dark Mode**
  - Full dark mode support across all pages
  - Automatic theme persistence

### User Experience Features

- ✅ Responsive design for all devices
- 🎨 Modern UI with Tailwind CSS
- 🔔 Real-time notifications
- 📊 User statistics and badges
- 🌍 Location-based threat filtering
- 🔍 Advanced search and filtering

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library**: [React 18](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Components**: Custom UI components with Radix UI primitives

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **API**: Next.js API Routes
- **Authentication**: [JWT (jsonwebtoken)](https://github.com/auth0/node-jsonwebtoken)
- **Password Hashing**: [bcrypt](https://github.com/kelektiv/node.bcrypt.js)

### Database
- **Database**: [MySQL 8.0](https://www.mysql.com/) / [MariaDB 10.4+](https://mariadb.org/)
- **Connection**: [mysql2](https://github.com/sidorares/node-mysql2) with connection pooling

### Development Tools
- **Language**: JavaScript (ES6+)
- **Package Manager**: npm / yarn / pnpm
- **Version Control**: Git

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0 or higher)
- **npm** (v9.0 or higher) or **yarn** or **pnpm**
- **MySQL** (v8.0 or higher) or **MariaDB** (v10.4 or higher)
- **Git**

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/aware.git
cd aware
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration (see [Environment Variables](#-environment-variables) section).

### 4. Set Up the Database

See the [Database Setup](#-database-setup) section below.

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Database Setup

### 1. Create Database

```sql
CREATE DATABASE aware_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

### 2. Import Schema

```bash
mysql -u your_username -p aware_db < database/aware_db.sql
```

Or use phpMyAdmin or MySQL Workbench to import the `aware_db.sql` file.

### 3. Import Seed Data (Optional)

```bash
mysql -u your_username -p aware_db < database/seed_data.sql
```

### Database Schema Overview

| Table | Description |
|-------|-------------|
| `users` | User accounts and preferences |
| `posts` | User-generated posts (warnings, stories, tips) |
| `comments` | Comments on posts |
| `likes` | Post likes |
| `threat_reports` | User-submitted threat reports |
| `post_reports` | Reports of inappropriate posts |
| `user_activities` | Activity log for analytics |

---

## 🔐 Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=aware_db
DB_PORT=3306

# JWT Secret (Generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Application URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Node Environment
NODE_ENV=development
```

### Generating a Secure JWT Secret

```bash
# Linux/macOS
openssl rand -base64 32

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

---

## 📁 Project Structure

```
aware/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication pages
│   │   ├── login/
│   │   ├── signup/
│   │   └── welcome/
│   ├── (dashboard)/              # Main application pages
│   │   ├── dashboard/            # Social feed
│   │   ├── trends/               # Threat trends
│   │   ├── new-post/             # Create post
│   │   ├── profile/              # User profile
│   │   ├── settings/             # User settings
│   │   └── report-threat/        # Report threats
│   ├── api/                      # API Routes
│   │   ├── auth/
│   │   ├── posts/
│   │   ├── trends/
│   │   └── user/
│   ├── layout.jsx                # Root layout
│   └── page.jsx                  # Landing page
├── components/                   # React components
│   └── ui/                       # Reusable UI components
├── contexts/                     # React Context providers
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   └── AccessibilityContext.jsx
├── lib/                          # Utility functions
│   └── db.js                     # Database connection
├── public/                       # Static assets
├── database/                     # Database files
│   ├── aware_db.sql              # Schema
│   └── seed_data.sql             # Sample data
├── .env.local                    # Environment variables (create this)
├── .env.example                  # Example env file
├── .gitignore
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

---

## 🔌 API Routes

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/signup` | User registration |
| GET | `/api/auth/me` | Get current user |

### Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/posts` | Get all posts |
| POST | `/api/posts` | Create new post |
| POST | `/api/posts/like` | Like/unlike a post |
| GET | `/api/posts/comments` | Get post comments |
| POST | `/api/posts/comments` | Add comment |
| POST | `/api/posts/report` | Report a post |

### Trends

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trends?period=This Week` | Get threat trends |

### User Settings

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/PATCH | `/api/user/privacy` | Privacy settings |
| GET/PATCH | `/api/user/notification-settings` | Notification settings |
| GET/PATCH | `/api/user/feed-preferences` | Feed preferences |
| GET/PATCH | `/api/user/location-settings` | Location settings |
| GET/PATCH | `/api/user/accessibility-settings` | Accessibility settings |
| GET/PATCH | `/api/user/experience-mode` | Experience mode |
| GET | `/api/user/stats` | User statistics |

---

## 💻 Usage

### Default Test Account

```
Email: sarah.johnson@email.com
Password: password123
```

### Creating a New Post

1. Navigate to the **New Post** page
2. Choose a category (Warning, Story, or Tip)
3. Write your content
4. Add relevant tags
5. Set threat level
6. Submit

### Viewing Trends

1. Go to the **Trends** page
2. Select time period (This Week, This Month, All Time)
3. Click on any threat to see details and protection tips
4. Report new threats using the "Report This Threat" button

### Customizing Settings

1. Navigate to **Profile** → **Settings**
2. Adjust privacy, notifications, feed preferences, etc.
3. Changes are saved automatically

---

## 📸 Screenshots

### Dashboard - Social Feed
*Light and dark mode views of the main feed where users share threats*

### Trends Dashboard
*Analytics showing trending cybersecurity threats with statistics*

### User Settings
*Comprehensive settings panels for privacy, notifications, and accessibility*

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

### 1. Fork the Repository

Click the "Fork" button at the top right of this page.

### 2. Clone Your Fork

```bash
git clone https://github.com/your-username/aware.git
cd aware
```

### 3. Create a Branch

```bash
git checkout -b feature/amazing-feature
```

### 4. Make Your Changes

- Write clean, readable code
- Follow existing code style
- Add comments where necessary
- Test thoroughly

### 5. Commit Your Changes

```bash
git add .
git commit -m "Add amazing feature"
```

### 6. Push to Your Fork

```bash
git push origin feature/amazing-feature
```

### 7. Open a Pull Request

Go to the original repository and click "New Pull Request".

### Code Style Guidelines

- Use meaningful variable and function names
- Follow React best practices
- Keep components small and focused
- Write reusable code
- Add JSDoc comments for functions
- Ensure responsive design

---



## 🗺️ Roadmap


- [ ] Mobile app (React Native)
- [ ] AI-powered threat detection
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] Analytics and reporting tools
- [ ] Email notifications
- [ ] Social media integration
- [ ] Two-factor authentication
- [ ] API documentation with Swagger

---

## 🔒 Security

### Reporting Security Vulnerabilities

If you discover a security vulnerability, please email us at security@aware.com instead of using the issue tracker.

### Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ SQL injection prevention with parameterized queries
- ✅ XSS protection
- ✅ CSRF protection
- ✅ Input validation and sanitization

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Aware Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

See also the list of [contributors](https://github.com/yourusername/aware/contributors) who participated in this project.

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for beautiful icons
- The cybersecurity community for inspiration
- All contributors who helped improve this project

---

## 📧 Contact

**Project Maintainer**: Your Name

- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

**Project Link**: [https://github.com/yourusername/aware](https://github.com/yourusername/aware)

---

## ⭐ Show Your Support

Give a ⭐️ if this project helped you learn about cybersecurity!

---

<div align="center">

**Built with ❤️ for a safer internet**

[⬆ Back to Top](#️-aware---cybersecurity-awareness-platform)

</div>
