
import './App.css'
import { useEffect,useState } from 'react'
function App() {
 const[count, setCount] = useState(0);
 const[total,setTotal]= useState(1);

  // first-> side-effect function
  // second-> cleanup function
  // third->  comma-separated dependency array


  //  variation-2 : run on only first render
  // useEffect(() => {
  //     alert("Aree wah Bhut chlak ho!!");
  // },[])

  // variation-1: run on every render
  //   useEffect(() => {
  //     alert("inside useEffect");
  // })

  // variation-3: run on first render and on change of count variable
  useEffect(() => {
      alert(`Count is updated to ${count} and Total is updated to ${total}`);
  },[count,total])


    function handleClick(){
      setCount(count+1);

    }

    function handleClick(){
      setTotal(total+1);

    }
  return (
   <div>
    <button onClick={handleClick}>
    Update Count
    </button>
    <br/>
     Button is Clicked : {count} times
     <br/>

  
   <button onClick={handleClick}>
        Total Update 
    </button>
    <br/>
    Total Updation is : {total} times
     <br/>
     </div>
  )
}

export default App
