# Astro Journal App

Astro Journal is a React Native mobile app for daily journaling with a touch of astrology. It features daily horoscopes, a private offline-first journal, and a clean, modern interface.

## 📸 Screenshots

| Home Screen | Home Screen (Entries) | Journal Screen |
| :---: | :---: | :---: |
| <img src="assets/home1.png" width="250"> | <img src="assets/home2.png" width="250"> | <img src="assets/write.png" width="250"> |

## ✨ Core Features

-   **Daily Horoscopes:** Fetches daily astrological readings from the Prokerala API.
-   **Private Journal:** Write, edit, and manage offline-first journal entries with auto-saving and delete functionality.
-   **Zodiac Selection:** Instantly switch between any of the 12 zodiac signs.
-   **State Management:** Centralized and predictable state powered by Redux Toolkit.

## 🔧 Tech Stack

-   **Framework:** React Native (Expo)
-   **State Management:** Redux Toolkit
-   **Routing:** React Navigation
-   **Local Storage:** AsyncStorage

## 🚀 Getting Started

**Prerequisites:** Node.js, npm, and the Expo Go app.

1.  **Clone & Install:**
    ```bash
    git clone https://github.com/stickqz/journal.git
    cd astro-journal
    npm install
    ```
2.  **API Credentials:**
    Add your Prokerala API `clientId` and `clientSecret` in `src/services/api.js`.

3.  **Run the app:**
    ```bash
    npx expo start
    ```
    Scan the QR code with the Expo Go app.

## 📈 Future Roadmap

-   **Push Notifications:** Daily reminders to encourage journaling.
-   **Search & Filter:** Easily find past entries.
-   **Cloud Sync:** Optional backup for journal entries.
-   **Security:** Add authentication and secure the app with a PIN/biometrics.
-   **Theming:**  Add themes and UI customization.
