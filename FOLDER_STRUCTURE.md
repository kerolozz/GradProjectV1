# 📁 Project Folder Structure

This document outlines the complete folder structure of the Campaign Platform project.

## 🏗️ Complete Structure

```
src/
│
├── 🧩 components/              # Reusable UI components
│   ├── common/                 # Generic components (Button, Card, Input, etc.)
│   │   ├── Badge.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── KPICard.jsx
│   │   ├── Modal.jsx
│   │   └── Table.jsx
│   ├── layout/                 # Layout components
│   │   ├── Header.jsx
│   │   ├── Layout.jsx
│   │   └── Sidebar.jsx
│   └── ui/                     # UI-specific components
│       └── ScrollProgress.jsx
│
├── ⚙️ config/                  # Configuration files
│   ├── constants.js            # App constants (roles, statuses, platforms)
│   └── theme.js                # Theme config (colors, animations, gradients)
│
├── 🌐 context/                 # React Context providers
│   └── AppContext.jsx          # Global app state context
│
├── 📊 data/                    # Static & mock data
│   ├── content.js              # Landing page content
│   └── mockData.js             # Mock data for development
│
├── ✨ features/                # Main app features (modularized)
│   │
│   ├── 🏢 owner/               # Owner-specific features
│   │   ├── api/                # Owner API calls
│   │   ├── components/         # Owner UI components
│   │   │   └── OwnerDashboard.jsx
│   │   ├── hooks/              # Owner custom hooks
│   │   └── store/              # Owner state management
│   │
│   ├── 👤 influencer/          # Influencer-specific features
│   │   ├── api/
│   │   ├── components/
│   │   │   └── InfluencerDashboard.jsx
│   │   ├── hooks/
│   │   └── store/
│   │
│   ├── 📢 campaigns/           # Campaign management
│   │   ├── api/
│   │   ├── components/
│   │   │   └── CampaignsList.jsx
│   │   ├── hooks/
│   │   └── store/
│   │
│   ├── 🎨 creators/            # Creator/Influencer directory
│   │   ├── api/
│   │   ├── components/
│   │   │   └── CreatorsDirectory.jsx
│   │   ├── hooks/
│   │   └── store/
│   │
│   ├── 🔔 notifications/       # Notifications system
│   │   ├── api/
│   │   ├── components/
│   │   │   └── NotificationsPage.jsx
│   │   ├── hooks/
│   │   └── store/
│   │
│   ├── 💬 messaging/           # Chat & messaging
│   │   ├── api/
│   │   ├── components/
│   │   │   └── MessagesPage.jsx
│   │   ├── hooks/
│   │   └── store/
│   │
│   ├── 📺 channels/            # Social media channels
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── store/
│   │
│   ├── 📅 calendar/            # Content calendar
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── store/
│   │
│   ├── 📊 analytics/           # Analytics & reporting
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── store/
│   │
│   └── 🏠 landing/             # Landing page
│       ├── api/
│       ├── components/
│       │   ├── AIInAction.jsx
│       │   ├── AnalyticsDashboard.jsx
│       │   ├── CampaignPlanner.jsx
│       │   ├── CollaborationBoard.jsx
│       │   ├── CommunicationSystem.jsx
│       │   ├── Features.jsx
│       │   ├── Footer.jsx
│       │   ├── Hero.jsx
│       │   └── Marketplace.jsx
│       └── hooks/
│
├── 🪝 hooks/                   # Global custom React hooks
│   ├── useDebounce.js          # Debounce hook
│   ├── useLocalStorage.js      # localStorage hook
│   ├── useMediaQuery.js        # Media query hook
│   └── useScrollEffects.js     # Scroll effects hook
│
├── 📄 pages/                   # Route-based page components
│   ├── CampaignsPage.jsx       # /owner/campaigns
│   ├── CreatorsPage.jsx        # /owner/creators
│   ├── InfluencerDashboardPage.jsx  # /influencer/dashboard
│   ├── landing.jsx             # / (landing page)
│   ├── MessagesPage.jsx        # /messages
│   ├── NotificationsPage.jsx   # /notifications
│   └── OwnerDashboardPage.jsx  # /owner/dashboard
│
├── 🔌 services/                # API service layer
│   └── api.js                  # Axios configuration & interceptors
│
├── 🛠️ utils/                   # Utility/helper functions
│   ├── helpers.js              # General helper functions
│   └── validators.js           # Form validation utilities
│
├── 📱 store/                   # Global state management (Zustand)
│   ├── messageStore.js         # Message/chat state
│   └── notificationStore.js    # Notification state
│
├── App.jsx                     # Main app with routing
├── main.jsx                    # App entry point
└── index.css                   # Global styles & animations
```

---

## 📋 Folder Breakdown

### 🧩 `/components`
**Purpose:** Reusable UI components used across the application

#### `/components/common`
Generic, reusable components:
- `Badge.jsx` - Status badges with variants
- `Button.jsx` - Button component with multiple styles
- `Card.jsx` - Glassmorphism card container
- `Input.jsx` - Form input with validation
- `KPICard.jsx` - Dashboard KPI cards
- `Modal.jsx` - Modal dialog component
- `Table.jsx` - Sortable data table

#### `/components/layout`
Layout structure components:
- `Header.jsx` - Top navigation bar
- `Sidebar.jsx` - Side navigation menu
- `Layout.jsx` - Main layout wrapper

---

### ⚙️ `/config`
**Purpose:** Application-wide configuration

- `constants.js` - App constants (user roles, statuses, platforms, etc.)
- `theme.js` - Design system (colors, animations, gradients, shadows)

---

### 🌐 `/context`
**Purpose:** React Context API providers for global state

- `AppContext.jsx` - App-wide context (sidebar, theme, etc.)

**Usage:**
```jsx
import { useApp } from '../context/AppContext';

const { sidebarOpen, toggleSidebar } = useApp();
```

---

### 📊 `/data`
**Purpose:** Static and mock data for development

- `mockData.js` - Mock data for all features
- `content.js` - Landing page content

---

### ✨ `/features`
**Purpose:** Feature-based modules (main app functionality)

Each feature follows this structure:
```
feature-name/
├── api/          # API calls specific to this feature
├── components/   # UI components for this feature
├── hooks/        # Custom hooks for this feature
└── store/        # State management for this feature
```

**Current Features:**
- `owner/` - Owner dashboard & management
- `influencer/` - Influencer dashboard
- `campaigns/` - Campaign management
- `creators/` - Creator directory
- `notifications/` - Notification system
- `messaging/` - Chat system
- `channels/` - Social media integration
- `calendar/` - Content scheduling
- `analytics/` - Analytics & reports
- `landing/` - Landing page

---

### 🪝 `/hooks`
**Purpose:** Global custom React hooks

- `useDebounce.js` - Debounce values
- `useLocalStorage.js` - localStorage management
- `useMediaQuery.js` - Responsive breakpoints
- `useScrollEffects.js` - Scroll animations

**Usage:**
```jsx
import { useDebounce } from '../hooks/useDebounce';

const debouncedSearch = useDebounce(searchQuery, 500);
```

---

### 📄 `/pages`
**Purpose:** Route-based page components

Each page imports feature components:
```jsx
// pages/OwnerDashboardPage.jsx
import OwnerDashboard from '../features/owner/components/OwnerDashboard';

const OwnerDashboardPage = () => {
  return <OwnerDashboard />;
};
```

**Current Pages:**
- `OwnerDashboardPage.jsx` → `/owner/dashboard`
- `InfluencerDashboardPage.jsx` → `/influencer/dashboard`
- `CampaignsPage.jsx` → `/owner/campaigns`
- `CreatorsPage.jsx` → `/owner/creators`
- `MessagesPage.jsx` → `/messages`
- `NotificationsPage.jsx` → `/notifications`
- `landing.jsx` → `/`

---

### 🔌 `/services`
**Purpose:** API service layer with Axios

- `api.js` - Axios instance, interceptors, error handling

**Usage:**
```jsx
import apiClient from '../services/api';

const fetchCampaigns = async () => {
  const response = await apiClient.get('/campaigns');
  return response.data;
};
```

---

### 🛠️ `/utils`
**Purpose:** Utility & helper functions

- `helpers.js` - General utilities (formatting, validation, etc.)
- `validators.js` - Form validation functions

**Usage:**
```jsx
import { formatNumber, formatCurrency } from '../utils/helpers';

const reach = formatNumber(2500000); // "2.5M"
const price = formatCurrency(2500); // "$2,500.00"
```

---

### 📱 `/store`
**Purpose:** Global state management (Zustand)

- `notificationStore.js` - Notification state
- `messageStore.js` - Message/chat state

**Usage:**
```jsx
import useNotificationStore from '../store/notificationStore';

const { notifications, addNotification } = useNotificationStore();
```

---

## 🎯 Best Practices

### Adding a New Feature

1. **Create feature folder:**
```bash
mkdir -p src/features/my-feature/{api,components,hooks,store}
```

2. **Create components:**
```jsx
// src/features/my-feature/components/MyComponent.jsx
```

3. **Create page:**
```jsx
// src/pages/MyFeaturePage.jsx
import MyComponent from '../features/my-feature/components/MyComponent';
```

4. **Add route:**
```jsx
// src/App.jsx
<Route path="/my-feature" element={<MyFeaturePage />} />
```

---

### File Naming Conventions

- **Components:** `PascalCase.jsx` (e.g., `OwnerDashboard.jsx`)
- **Hooks:** `camelCase.js` with `use` prefix (e.g., `useDebounce.js`)
- **Utils:** `camelCase.js` (e.g., `helpers.js`)
- **Pages:** `PascalCasePage.jsx` (e.g., `OwnerDashboardPage.jsx`)
- **Stores:** `camelCaseStore.js` (e.g., `notificationStore.js`)

---

### Import Order

```jsx
// 1. React & third-party
import React, { useState } from 'react';
import { motion } from 'framer-motion';

// 2. Components
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

// 3. Hooks
import { useDebounce } from '../../hooks/useDebounce';

// 4. Utils & Helpers
import { formatNumber } from '../../utils/helpers';

// 5. Config & Constants
import { colors } from '../../config/theme';
import { USER_ROLES } from '../../config/constants';

// 6. Data
import { mockData } from '../../data/mockData';
```

---

## 🚀 Quick Reference

### Commonly Used Paths

```jsx
// Components
import Button from '../components/common/Button';
import Layout from '../components/layout/Layout';

// Config
import { colors, animations } from '../config/theme';
import { USER_ROLES } from '../config/constants';

// Hooks
import { useDebounce } from '../hooks/useDebounce';

// Utils
import { formatNumber } from '../utils/helpers';

// Services
import apiClient from '../services/api';

// Store
import useNotificationStore from '../store/notificationStore';

// Data
import { mockCampaigns } from '../data/mockData';
```

---

## 📚 Additional Resources

- **PROJECT_SUMMARY.md** - Complete feature list & design guide
- **README.md** - Setup & installation instructions
- **tailwind.config.js** - Tailwind configuration & custom animations

---

**Last Updated:** November 2025

