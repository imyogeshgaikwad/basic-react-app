import './App.css'
import Title from  "./Title.jsx"


function Description (){
  return<p>This is my description for title</p>
}

function App() {
return (
<div>
  <Title/>
  <Description/>
  <Description/>
  </div>
  )
}

export default App;

