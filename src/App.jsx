import {useState} from 'react';

function App(){
  const[weight,setWeight]=useState("");
  const[height,setHeight]=useState("");
  const[bmi,setBmi]=useState(null);

  const calculate=()=>{
    if(height>0 && weight>0)
    {
      const heightInMin=(height/100);
      const result=(weight/(heightInMin*heightInMin)).toFixed(2);
      setBmi(result);

    }


  }
  return(
    <div>
      <input
      type="number"
      placeholder="Enter weight"
      value={weight}
      onChange={(e)=>setWeight(e.target.value)}
      />
      <input
      type="number"
      placeholder="Eneter height"
      value={height}
      onChange={(e)=>setHeight(e.target.value)}
      />
   <button onClick={calculate}>BMI Calculate</button>
   {bmi && <h3>Your Bmi:{bmi}</h3>}
    </div>
  );
}
export default App;