# QuickNotes

A modern React application for taking and managing notes. Built with Vite for fast development and Tailwind CSS for responsive design. Features authentication, note CRUD, and a clean UI.

## Features

- **User Authentication:** Sign up, login, and logout functionality.
- **Create, Read, Update, Delete Notes:** Manage your notes securely.
- **Responsive Design:** Works on mobile and desktop.
- **Realtime Updates:** Notes update instantly.
- **Secure Storage:** Notes are stored with enterprise-grade security.
- **Reusable Components:** Modular React components for maintainability.

## Technologies Used

- **React**: UI library for building interactive interfaces.
- **Vite**: Fast build tool and development server.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Firebase**: Authentication and Firestore database.
- **Lucide React**: Icon library.
- **ESLint**: Linting for code quality.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/your-username/quicknotes.git
   cd quicknotes
   ```
2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```
3. **Configure Firebase:**
   - Copy your Firebase config to `src/firebaseconfig.js`.

4. **Run the development server:**
   ```sh
   npm run dev
   # or
   yarn dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

To build the app for production, run:

```sh
npm run build
# or
yarn build
```

This will create an optimized build in the `dist` directory.

### Running Tests

To run tests, use:

```sh
npm test
# or
yarn test
```

## File Structure

```
TPU/7-Day-Course-Repo/
├── src/
│   ├── components/      # React components
│   ├── context/         # Auth context
│   ├── routes/          # App routes
│   ├── firebaseconfig.js# Firebase config
│   ├── index.css        # Tailwind CSS
│   └── main.jsx         # App entry point
├── public/
├── package.json
├── tailwind.config.js
└── README.md
```

## License

This project is licensed under the MIT License.

---

Made with ❤️ by samonclique
