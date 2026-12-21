# Infobeans Employee Management Dashboard

A React-based Employee Management Dashboard built using React, Redux Toolkit, and Axios. 

## 1. Technologies Used

- **React** – Building reusable UI components.
- **Vite** – Frontend development and build tool.
- **Redux Toolkit** – Managing application state.
- **React Redux** – Connecting React components with Redux.
- **Axios** – Making HTTP requests to REST APIs.
- **React Router DOM** – Application routing.
- **JavaScript, HTML, CSS** – Core frontend technologies.

## 2. Project Setup

### Step 1: Create a React application

Create a new React project using Vite:

```bash
npm create vite@latest employee-dashboard
```

Select:
- Framework: React
- Variant: JavaScript

Navigate to the project directory:

```bash
cd employee-dashboard
```

### Step 2: Install dependencies

Install the required packages:

```bash
npm install
```

Install Redux Toolkit, React Redux, Axios, and React Router:

```bash
npm install @reduxjs/toolkit react-redux axios react-router-dom
```

### Step 3: Start the development server

```bash
npm run dev
```

The application will start on the local development server URL displayed in the terminal.


## 4. Redux Configuration

Redux Toolkit is used to manage employee data and API request states.

### Store Configuration

The Redux store is created using `configureStore()` in `src/app/store.js`.

The employee reducer is registered in the store so that components can access employee-related state.

### Employee Slice

The employee slice is created using `createSlice()`.

It manages:
- Employee records
- GET API loading status
- GET API error messages
- POST API loading status
- POST API error messages
- Last refreshed timestamp
- Newly added employees

### Async Thunks

`createAsyncThunk()` is used to handle asynchronous API operations.

It automatically generates three action states:

- `pending` – API request is in progress.
- `fulfilled` – API request completed successfully.
- `rejected` – API request failed.

These states are handled using `extraReducers` in the employee slice.

## 5. API Integration

The project uses the DummyJSON API for employee data.

**GET Employees**

```text
https://dummyjson.com/users
```

The API response is used to display employee information such as:

- Employee ID
- First Name
- Last Name
- Email
- Gender
- Age
- Phone
- Department

**POST Employee**

```text
https://dummyjson.com/users/add
```

This endpoint simulates adding a new employee. DummyJSON does not permanently save the newly added record on its server.

## 6. Connecting Redux with React

The Redux store is made available to the React application using the `Provider` component from `react-redux`.

The application is wrapped with:

```jsx
<Provider store={store}>
  <App />
</Provider>
```

React components use:

- `useDispatch()` to dispatch Redux actions.
- `useSelector()` to access Redux state.

## 7. Running the Project

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd employee-dashboard
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```
