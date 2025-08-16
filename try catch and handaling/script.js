 let a = prompt("Enter first number ")
  
 let b = prompt("Enter the second Number")
 if(isNaN(a) || isNaN(b)){
    throw SyntaxError("Sorry This is not allowed")
 }
 let sum =parseInt(a) +parseInt(b) 
 function main(){ 
 let x = 1;
 try {
    console.log("the Sum is ", sum*1 );
    return true
 } catch (error) {
   console.log("error ho gaya bhai")
   return false
 }
 finally{
    console.log("files are being closed and db connection method")
 }
 }
 let c = main()