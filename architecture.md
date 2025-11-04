# Application Architecture

This document provides a high-level overview of this application's specific architecture, based on its directory structure and dependencies.

## Overview

The application is a React Native project built with Expo. It follows a modular architecture with a clear separation of concerns. The primary architectural patterns and libraries used are:

*   **UI**: React Native with React Native Paper and React Native Elements for UI components.
*   **State Management**: React Context.
*   **Navigation**: React Navigation for handling routing and navigation between screens.
*   **API Communication**: Axios for making HTTP requests to a backend server.
*   **Forms**: Formik and Yup for building and validating forms.

## Directory Structure

The `src` directory is organized as follows, reflecting the architecture of this application:

*   **`api/`**: Contains the logic for making API calls using Axios.
*   **`components/`**: Houses reusable UI components used throughout the application, built with React Native Paper and React Native Elements.
*   **`context/`**: Implements React Context for state management that is not global.
*   **`data/`**: Contains static or mock data.
*   **`helpers/`**: Includes helper functions that can be used across the application.
*   **`hooks/`**: Defines custom React hooks.
*   **`interfaces/`**: Contains TypeScript interfaces for type safety.
*   **`libraries/`**: Includes configurations for or wrappers around third-party libraries.
*   **`locale/`**: Manages internationalization (i18n) for different languages.
*   **`navigation/`** and **`navigators/`**: Manages the application's navigation stack using React Navigation.
*   **`screens/`**: Contains the main screens of the application.
*   **`services/`**: Provides services that abstract away business logic or external interactions, such as Firebase messaging.
*   **`theme/`**: Defines the application's theme, including colors, fonts, and spacing.
*   **`types/`**: Contains global TypeScript types.
*   **`utils/`**: A collection of utility functions.
