# Admin Dashboard

A modern, responsive admin dashboard built with Next.js, React, TypeScript, and Tailwind CSS. This project provides a clean interface for monitoring business metrics, viewing analytics, managing orders, handling users, and updating workspace settings.

## Description

Admin Dashboard is a frontend web application designed to give administrators a centralized view of important business and operational data. It solves the problem of scattered information by organizing key metrics, order details, user management, analytics, and settings into one easy-to-use dashboard.

The project focuses on clean UI design, reusable components, responsive layouts, and lightweight functionality without relying on heavy chart or UI libraries.

## Features

- Dashboard overview with revenue, subscriptions, issues, and refund metrics
- Analytics page with weekly revenue and conversion funnel views
- Orders page with customer order details in a structured layout
- Users page with add user functionality
- Save added users using browser local storage
- Delete users from the user list
- Form validation for required user inputs
- Collapsible sidebar navigation
- Sidebar icons, hover effects, and active page highlighting
- Reusable UI components for buttons, inputs, labels, dialogs, cards, and headers
- CSS-based charts and progress indicators
- Responsive design for desktop and smaller screens

## Tech Stack

- Next.js
- React
- TypeScript
- JavaScript
- Tailwind CSS
- CSS
- LocalStorage
- ESLint



### Dashboard Page

![Dashboard Screenshot](./public/dashboard-placeholder.png)

### Users Page

![Users Screenshot](./public/users-placeholder.png)

### Orders Page

![Orders Screenshot](./public/orders-placeholder.png)

## Installation

Follow these steps to run the project locally:

```bash
git clone <your-repository-url>
```

```bash
cd admin-dashboard
```

```bash
npm install
```

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

## Usage

- Use the sidebar to navigate between Dashboard, Analytics, Orders, Users, and Settings.
- View key business metrics on the Dashboard page.
- Check order details from the Orders page.
- Go to the Users page to add a new user using the modal form.
- Saved users are stored in browser local storage.
- Use the Delete button to remove users from the list.
- Click the sidebar menu icon to collapse or expand the sidebar.

## Project Structure

```text
admin-dashboard/
├── app/
│   ├── (dashboard)/
│   │   ├── analytics/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── orders/
│   │   │   └── page.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   ├── users/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   └── label.tsx
│   ├── Header.tsx
│   ├── MetricCard.tsx
│   ├── SectionCard.tsx
│   ├── Sidebar.tsx
│   └── UserModal.tsx
├── lib/
│   └── dashboard-data.ts
├── public/
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Folder Explanation

- `app/` contains all application routes and page layouts.
- `app/(dashboard)/` contains the protected dashboard pages and shared dashboard layout.
- `components/` contains reusable UI and dashboard components.
- `components/ui/` contains basic UI building blocks such as button, input, label, and dialog.
- `lib/` contains shared static dashboard data used across pages.
- `public/` stores static assets such as images and icons.
- `globals.css` contains global styles, layout classes, theme variables, and responsive styles.

## Author

**Your Name**

GitHub:https://github.com/Rahul755-bit/admin-dashboard.git


