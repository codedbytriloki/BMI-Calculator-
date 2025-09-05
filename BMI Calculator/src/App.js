import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [condition, setCondition] = useState("");

  const calculateBMI = () => {
    if(height > 0 && weight >0 ){
      const heightCm = height * 30.48;
      const bmiValue = ( weight / ((heightCm / 100) ** 2)).toFixed(1);
      setBmi(bmiValue);

    if( bmi < 18.5){
      setCondition("Underweight");
    }
    else if(bmi > 18.5 && bmi < 25){
      setCondition("Normal Weight");
    }
    else if(bmi >= 25 && bmi < 30){
      setCondition("Over Weight");
    }
    else{
      setCondition("Obese");
    }
    }else{
      alert("Please enter valid weight and height");
    }
  };

  function resetBmi(){
    setHeight("");
    setWeight("");
    setBmi(null);
    setCondition("");
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center">BMI Calculator</h1>
      <div className="mb-3 row">
        <label className="col-sm-2 col-form-label">Enter Weight:</label>
        <div className="col-sm-10">
          <input type="number" className="form-control" placeholder="Enter weight" onChange={(e) => setWeight(e.target.value)} />
        </div>
      </div>
      <div className="mb-3 row">
        <label className="col-sm-2 col-form-label">Enter Height:</label>
        <div className="col-sm-10">
          <input type="number" className="form-control" placeholder="Enter height"  onChange={(e) => setHeight(e.target.value)}/>
        </div>
      </div>
      <div className="mb-4">
        <button className="btn btn-primary me-2" onClick={calculateBMI}>Calculate</button>
        <button className="btn btn-secondary" onClick={resetBmi}>Reset</button>
      </div>
      {
        bmi && (
      <div className="alert alert-info">
        <h3 className="mb-1">BMI : {bmi}</h3>
        <h4>Status :{condition}</h4>
      </div>
        )
      }
    </div>
  )
}

export default App

