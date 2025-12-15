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

