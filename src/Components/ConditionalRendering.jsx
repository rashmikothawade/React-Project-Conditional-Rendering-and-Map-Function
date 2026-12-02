
function ConditionalRendering() {
  let login=false;

//   if(login){
//     return(
//       <>
//       <h3>True Condition Rendering</h3>
//       </>
//     )
//   }
//   else{
//     return(
//       <>
//       <h3>False Condition Rendering</h3>
//       </>
//     )
//   }


    return(
        <>
        {login?<h3>True Condition Rendering</h3>:<h3>False Condition Rendering</h3>}
        </>
    )
    

}

export default ConditionalRendering