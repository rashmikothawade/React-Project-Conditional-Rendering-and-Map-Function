
import './App.css'
import ConditionalRendering from './Components/ConditionalRendering'
import Login from './Components/login'
import LoginSuccess from './Components/LoginSuccess'
import MapFunction from './Components/MapFunction';
import ViewStudent from './Components/ViewStudent';

function App() {

  let login=true;

  return (
    <>
    <div className="ConditionalRendering">
      <h1>Conditional Rendering</h1>
      <ConditionalRendering/>
      {
        login?<Login/>:<LoginSuccess/>
      }
    </div>
    <div className="MapFunction">
      <MapFunction/>
    </div>
    <br></br>
    
    <div className='studenttable'>
      <h1>View Students Details</h1>
      <ViewStudent/>
    </div>
    
    </>
  )

}

export default App
