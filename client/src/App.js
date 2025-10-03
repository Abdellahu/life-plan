import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import './Bootstrap.min.css'
import Footer from './Components/Main/Footer';
import Header from './Components/Main/Header';
import Home from './Components/Main/Home';
import Plan from './Components/Plan/Plan';
import FourO4 from './Components/Main/FourO4';
import SharedLayout from './Components/Main/SharedLayout';
import Dashboard from './Components/Dashboared/Dashboard';
import SignIn from './Components/Main/SignIn';
import AnimatedStarsBackground from './Components/Main/AnimatedStarsBackground';
import Admin from './Components/Main/Admin';

function App() {
  return (
   <BrowserRouter>
   <AnimatedStarsBackground />
   <Header />
      <Routes>
        <Route path='/' element={<SharedLayout />}>
            <Route path='/' element={<Home />} />
            <Route path='/plan' element={<Plan />} />
            <Route path='/dashboard' element={<Dashboard />} /> 
            <Route path={'/admin-abdellah-3098'} element={<Admin />} /> 
        </Route>
            <Route path='/signin' element={<SignIn />} />
            <Route path='/*' element={<FourO4 />} />
      </Routes>
   </BrowserRouter>
  );
}

export default App;
