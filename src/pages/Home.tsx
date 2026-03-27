import { useState } from 'react';
import Header from '../components/common/Header';
import NavBar from '../components/common/NavBar';

const Home = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);
  
  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };
  
  return (
    <div>
      <Header toggleNav={toggleNav} toggleCollapse={toggleCollapse} isCollapsed={isCollapsed}/>
      <NavBar isNavOpen={isNavOpen} toggleNav={toggleNav} isCollapsed={isCollapsed} />
    </div>
  );
};

export default Home;