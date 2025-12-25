# Marwadtech Internship Assessment - Frontend Application

A comprehensive management dashboard built with React.js for the Marwadtech frontend developer internship assessment.

## Features

### ✅ Task 1: Authentication & Session Management
- **Login/Registration Screens**: Clean, user-friendly authentication forms
- **Real-time Validation**: Mobile number validation (10 digits) with instant feedback
- **Session Persistence**: Users remain logged in after page refresh using LocalStorage
- **Mock Authentication**: Simulated API responses for login/registration

### ✅ Task 2: Product Catalog with Pagination
- **Product Listing**: Display products with Name, Price, Category, Stock, and Status
- **Numbered Pagination**: Exactly 10 items per page with numbered navigation
- **Search Functionality**: Real-time product search with debouncing
- **Status Filtering**: Filter products by Active/Inactive status
- **Mock Data**: 35+ sample products to demonstrate functionality

### ✅ Task 3: Analytics Dashboard
- **Statistic Cards**: Display Total Users, Products, Orders, and Revenue
- **Date Filtering**: Today, Yesterday, Weekly, Monthly, and Custom Range options
- **Dynamic Updates**: Cards update based on selected date filter
- **Visual Indicators**: Show percentage changes with appropriate colors

### ✅ Task 4: Media Handling & Preview
- **Image Upload**: Select images from device with 5MB size limit
- **Live Preview**: Immediate preview before upload
- **Success State**: Gallery view showing uploaded images
- **Drag & Drop**: Support for drag-and-drop file uploads
- **Image Management**: Delete uploaded images from the gallery

## Technical Implementation

### Architecture
- **Component-Based**: Modular, reusable components
- **Context API**: Global state management for authentication
- **React Router**: Client-side routing with protected routes
- **CSS Modules**: Component-scoped styling

### Key Features
1. **Responsive Design**: Works on mobile, tablet, and desktop
2. **Loading States**: Visual feedback during async operations
3. **Error Handling**: User-friendly error messages
4. **Form Validation**: Real-time validation with helpful messages
5. **Accessibility**: Semantic HTML and proper ARIA labels

### State Management
- LocalStorage for session persistence
- React Context for global auth state
- Component state for forms and filters
- Custom hooks for reusable logic

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd marwadtech-internship