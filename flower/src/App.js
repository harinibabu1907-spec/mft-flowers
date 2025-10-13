import logo from './logo.svg';
import './App.css';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Nav from './navbar/Nav';
import Home from './home/Home';
import Footer from './footer/Footer'
import Pro1 from './Products/Pro1';
import Pro2 from './Products/Pro2';
import Pro3 from './Products/Pro3';
import Pro4 from './Products/Pro4';
import Pro5 from './Products/Pro5';
import Cart from './Products/Cart';

function App() {
  return (
    <div>
      <BrowserRouter>
  <Nav/>
  <Routes>
    <Route path="/home" element= {<Home/>}/>
    <Route path="/pro1" element= {<Pro1/>}/>
    <Route path="/pro2" element= {<Pro2/>}/>
    <Route path="/pro3" element= {<Pro3/>}/>
    <Route path="/pro4" element= {<Pro4/>}/>
    <Route path="/pro5" element= {<Pro5/>}/>
    <Route path="/pro6" element={<Cart/>}/>  </Routes>
  <Footer/>
  </BrowserRouter>  
      

    </div>
  );
}

export default App;

