In this project, you will create a Weather App that allows users to search for weather data using the [OpenWeatherMap API](https://openweathermap.org/api). This project builds on concepts from the "Handling Async Logic with Custom Hooks" lesson and demonstrates how to integrate APIs with React using custom hooks for data fetching combined with context and reducers.

![weather-app](https://d10o33fm60zzm6.cloudfront.net/react200-img/weatherAppRedux.png)

* * *

## Objectives

-   Use React functional components and hooks.
-   Implement a custom `useWeather` hook with context and reducers for API integration.
-   Handle loading, success, and error states in the UI.
-   Display dynamic data from an external API.

* * *

## Start with a Wireframe (React)

Before you write any code, sketch the UI and translate it into a **component wireframe**. Identify the main regions of the page and name them as React components (e.g., `<Header />`, `<Sidebar />`, `<TodoList />`, `<TodoItem />`). Create a simple **component tree** that shows parent/child relationships, note where **state** should live, what **props** each child needs, and how **events** (clicks, form submits) flow upward. Look for opportunities to make pieces **reusable** (e.g., `<Button />`, `<Card />`, `<Modal />`). Keep this artifact with your repo (e.g., `/docs/wireframe.png` or a short section in `README.md`) so it guides your implementation throughout the project.

## Step 1: Set Up the Project

1.  **Clone the Starter Repository:** Clone the starter repository:
    
    ```
    git clone https://github.com/cccareers/react200-weather-app-project.git
    ```
    
2.  **Install Dependencies:** Run the following command to install necessary dependencies:
    
    ```bash
    npm install
    ```
    
3.  **Add API Key:**
    
    -   Create a `.env` file in the project root.
        
    -   Add your OpenWeatherMap API key as an environment variable:
        
        ```
         WEATHER_API_KEY=your_api_key_here
        ```
        
    -   Ensure `.env` is included in `.gitignore` to keep your key secure.
        
4.  **Run the Application:** Start the development server:
    
    ```bash
    npm run dev
    ```
    
    Open [http://localhost:5173](http://localhost:5173/) in your browser.
    

* * *

## Step 2: Set Up Context and Reducer

### Create WeatherContext

Create a `src/context/WeatherContext.js` file for managing the global state of weather data and add the following code.

```javascript
import { createContext, useReducer } from 'react';

const WeatherContext = createContext();
```

In the same file, define the shape of the application state by adding the corresponging key-value pairs to the `initialState` variable. You want to keep track of 3 values: `loading`, `error`, and `data`.

```javascript
// Define your application state. 
// Consider 'loading', 'error', and 'data'
const initialState = {
  
};
```

In the same file, create a function called `weatherReducer` that takes in a `state` and an `action`, and add a switch statement inside of it to handle the different action types. Make sure you cover all the cases: FETCH\_START, FETCH\_SUCCESS, and FETCH\_ERROR.

```javascript
const weatherReducer = (state, action) => {
  // Add your reducer's logic here
};
```

And finally, add the following code at the bottom of the same file.

```javascript
export const WeatherProvider = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  return (
    <WeatherContext.Provider value={{ state, dispatch }}>
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherContext;
```

### Wrap App Component

In your `src/main.jsx` file, make sure you wrap the `<App/>` component with `WeatherProvider` as follows.

```javascript
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { WeatherProvider } from './context/WeatherContext';

ReactDOM.render(
  <WeatherProvider>
    <App />
  </WeatherProvider>,
  document.getElementById('root')
);
```

* * *

## Step 3: Create a Custom Hook

### Create `useWeather` Hook

Create a `src/hooks/useWeather.js` file to handle the async logic for fetching weather data from the server, and add the following code.

```javascript
import { useContext } from 'react';
import WeatherContext from '../context/WeatherContext';

const weather_api_url = "/api/search"

const useWeather = () => {
  const { state, dispatch } = useContext(WeatherContext);
  
  const fetchWeather = async (city) => {
    if (!city) return;
    dispatch({ type: 'FETCH_START' });

    // Add logic for fetching weather data. Make sure you handle any errors gracefully

  };

  return { ...state, fetchWeather };
};

export default useWeather;
```

* * *

## Step 4: Create WeatherDisplay Component

Create a `src/components/WeatherDisplay.jsx` file to display weather data from the context.

```javascript
import React from 'react';
import useWeather from '../hooks/useWeather';

const WeatherDisplay = () => {
  const { data, loading, error } = useWeather();

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (data) {
    // Add your code here

    // return the necessary elements to display the weather information
    return (
      <>
        
      </>
    );
  }

  return <p>Please search for a city to display weather data.</p>;
};

export default WeatherDisplay;
```

## Step 5: Update Components

### App Component

Update the `src/App.jsx` file to include the `useWeather` hook, the `WeatherDisplay` component, and handle user interactions.

```javascript
import WeatherDisplay from './components/WeatherDisplay';
import useWeather from './hooks/useWeather';
import { useState } from 'react';

function App() {

  const [city, setCity] = useState('');
  const { fetchWeather } = useWeather();

  const handleSearch = () => {
    fetchWeather(city);
  };

  return (
    <div>
      <h1>Weather App</h1>
      <div>
        {/* Add an input element for the city */}
        {/* Add an button element to handle search */}
      </div>
      <WeatherDisplay />
    </div>
  )
}

export default App
```

* * *

## Exit Criteria

1.  The app allows users to enter a city name and displays weather information.
2.  The app handles loading, success, and error states gracefully using context and reducers.
3.  Use Tailwind for styling.
4.  The UI is responsive and visually appealing.

Submit a screenshot of your wireframe and your GitHub repository URL in the next course activities.

* * *

## Bonus Challenges

1.  **Search History:** Keep track of the user’s search history and display it below the input field.
2.  **Advanced Data:** Fetch and display additional data like wind speed, humidity, and a 5-day forecast.
3.  **Unit Conversion:** Allow users to toggle between Celsius and Fahrenheit.
4.  **Error Handling:** Improve error messages for specific scenarios, such as invalid city names or API limits.

* * *

Build your Weather App using these instructions and let your creativity shine!