# React Course App

Course project starter focused on the first required functionalities:

1. Components
2. Routing
3. Forms

The application includes a navigation bar, a home page, a login form, a register form, and simple authentication state stored in `localStorage`.

## How to open

Open this folder in Visual Studio Code:

```bash
code .
```

## No npm option

If `npm` does not work on your computer, open this file directly with double click:

```text
standalone.html
```

This version uses React from CDN and does not require terminal commands.

## How to run

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```

Then open the shown local address, usually:

```text
http://localhost:5173
```

## Project structure

```text
src/
  components/
    AuthForm.jsx
    Navbar.jsx
    ProtectedRoute.jsx
  context/
    AuthContext.jsx
  pages/
    Dashboard.jsx
    Home.jsx
    Login.jsx
    Register.jsx
  App.jsx
  main.jsx
  styles.css
```

## Exam notes

For the next stages you can add:

- REST API with `json-server`
- Dynamic data rendered from the database
- GitHub commits for every separate development state
