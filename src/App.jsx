import React, { useState } from 'react'


const App = () => {
 

let [Formobj,SetObj]=useState({fname:"",lname:"",city:"",gender:""});


const inputOnchange =(pro,value)=>{
  SetObj(prevObj=>({
    ...prevObj,
    [pro]:value
  }))

}
const FormSubmit=(e)=>{
  e.preventDefault();
  console.log(Formobj)


}






  return (
    <div>
      <form onSubmit={FormSubmit} >
        <input onChange={(e)=>{inputOnchange("fname",e.target.value)}} value={Formobj.fname} type="text" placeholder='fast name' />
        <input onChange={(e)=>{inputOnchange("lname",e.target.value)}} value={Formobj.lname}type="text" placeholder='last name' />
        <select onChange={(e)=>{inputOnchange("city",e.target.value)}} value={Formobj.city}>
          <option value=""> Choose City</option>
           <option value="Kolkata">Kolkata</option>
           <option value="Bangladesh">Bangladesh </option>  
           <option value="rajshahi"> Rajshahi</option>

        </select>
        <br />
        <input onChange={(e)=>{inputOnchange("gender","male")}} checked={Formobj.gender==="male"} type="radio" name="gender"  />Male
        <input onChange={(e)=>{inputOnchange("gender","Female")}} checked={Formobj.gender==="Female"} type="radio" name='gender' />Female
        <button>Submit</button>






      </form>







    </div>
  )
}

export default App