# How to Run This Application

This document provides instructions on how to set up and run this React Native application.

## Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js** (LTS version recommended)
*   **npm** or **yarn**
*   **Expo CLI**: `npm install -g expo-cli`
*   **EAS CLI**: `npm install -g eas-cli`

## Environment Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```
    or
    ```bash
    yarn install
    ```

3.  **Set up environment variables**:
    Create a `.env` file in the root of the project and add the necessary environment variables. You can use `.env_example` as a template.

## Running the Application

### Development Mode

To run the app in development mode, you will need a [development client](https://docs.expo.dev/develop/development-builds/introduction/). Use the following command to start the Metro bundler:

```bash
npm run start
```

This will start the Metro bundler. You can then scan the QR code with the Expo Go app on your iOS or Android device to run the app.

### Running on a Specific Platform

*   **Android**:
    ```bash
    npm run android
    ```

*   **iOS**:
    ```bash
    npm run ios
    ```

## Building the Application

These instructions are for creating standalone builds of the application after generating the native project files.

### 1. Prebuild

First, generate the native android and ios directories using the Expo prebuild command. This command syncs your app.json configuration with the native project files. 

bash 
npx expo prebuild


### 2. Building for Android 

After prebuilding, you can create an Android App Bundle (.aab) for release.

```bash 
cd android 
./gradlew bundleRelease 
cd .. 
```
The output file will be located at android/app/build/outputs/bundle/release/app-release.aab. 

### 3. Building for iOS 

For iOS, after prebuilding, you need to install the CocoaPods dependencies and then use Xcode to archive the application. 
1. Install Pods:
cd ios && pod install && cd ..
2. Open the .xcworkspace file in Xcode.
3. Select a registered device or "Any iOS Device (arm64)". 
4. Go to Product > Archive to create the build.