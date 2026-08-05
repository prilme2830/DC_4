import HeadBanner from './HeadBanner.jsx'
import Skills from './Skills.jsx'

function App() {
 const name = "April Mae Ayta";
 const year = 3;

 return(
    <div>
        <h1>{name}</h1>
        <p>{year}rd Year BSIT</p>
        <p>Future Full-Stack Developer</p>
        <hr></hr>
        <HeadBanner />
        <Skills />
    </div>
 )
}
export default App
