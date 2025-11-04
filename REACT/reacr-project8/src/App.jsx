
import './App.css'
import { createContext,useState } from 'react';
import ChildA from './components/ChildA';
// Step:1  Create Context
 const UserContext = createContext();

// step:2 Wrap all the child inside a provider
// Step:3 provide a value to the provider
// step :4 consumer k andar jaake value ko consume kr lo

  const ThemeContext = createContext();

function App() {
 const[user,setUser]=useState({name:" Ramjee Coder"})
  const [theme, setTheme] = useState('light');
  return (

    // <>
    // <UserContext.Provider value={user}>
    //   <ChildA />
    // </UserContext.Provider>
    // </>
    <UserContext.Provider value={user}>
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div id='container' style={{ backgroundColor: theme === 'light' ? '#acd2bbff' : '#131111ff', color: theme === 'light' ? '#000' : '#fff' }}>
      <ChildA />

      </div>
    </ThemeContext.Provider>
    </UserContext.Provider>
  )
}

  
export default App
export {UserContext};
export {ThemeContext};
