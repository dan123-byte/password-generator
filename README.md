# Password Generator

A simple and modern password generator built with **HTML, CSS, and Vanilla JavaScript**. It allows users to generate customizable passwords with different character types and adjustable lengths.

## Features

- **Random Password Generation** – Generate random passwords instantly.
- **Adjustable Password Length** – Customize password length from 8 to 32 characters.
- **Character Options** – Choose which character types to include:
  - Uppercase Letters (A–Z)
  - Lowercase Letters (a–z)
  - Numbers (0–9)
  - Special Symbols (!@#$%)
- **Copy to Clipboard** – Easily copy generated passwords.
- **Password Strength Indicator** – Evaluate password strength based on its length and character composition.
- **Responsive Design** – Optimized for desktop and mobile screens.
- **Secure Random Generation** – Uses the Web Crypto API for cryptographically secure random values.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- Vite
- Web Crypto API

## Project Structure

```text
password-generator/
│
├── src/
│   ├── script.js
│   └── style.css
│
├── index.html
├── package.json
└── package-lock.json

```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/password-generator.git
   ```

2. Navigate to the project directory:

   ```bash
   cd password-generator
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

## How It Works

1. Select your desired password length.
2. Choose the character types to include.
3. Click **Generate Password**.
4. The application generates a randomized password using the selected character sets.
5. View the password strength indicator.
6. Click **Copy** to copy the generated password to your clipboard.

## Security

The application uses JavaScript's `crypto.getRandomValues()` API instead of `Math.random()` to generate cryptographically secure random values.

Generated passwords are not stored in a database or browser storage.

## Future Improvements

- [ ] Password generation history
- [ ] Show/hide password functionality
- [ ] Password strength progress bar
- [ ] Additional password customization options
- [ ] Download generated passwords as a text file
- [ ] Light and dark themes