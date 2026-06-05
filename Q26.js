// Callback Function Create a function:Pass a callback function that returns square of number.25

function calculate(num ,callback){
   const result=num*num;
     console.log(result)
    callback()
  
  

}
calculate(5,()=>console.log("square"))
