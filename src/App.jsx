import './App.css';
import Header from './layouts/Header/Header';
import Body from './layouts/Body/Body';
import MovieSearch from './sections/MovieSearch/MovieSearch';
import Navigation from './sections/Navigation/Navigation';
import BoardCardMovie from './components/BoardCardMovie/BoardCardMovie';
import RegisterForm from './sections/RegisterForm/RegisterForm';
import movies from './movies';
import { useEffect, useState, useRef, use } from 'react';
import useUserProfile from './hooks/use-userprofile.hook';

function App() {

  const [user, setUser] = useState();
  const [,,, leaveUser] = useUserProfile();
  const userRef = useRef(user);


  window.addEventListener('beforeunload', leaveUser())


  useEffect(() => {
    userRef.current = user;
  }, [user])



  return (
    <div className='search_page'>
      <Header>
        <Navigation user={user}/>
      </Header>
      <Body>
        <MovieSearch/>
        <BoardCardMovie movies={movies}/>
        <RegisterForm entranceUser={setUser}/>
      </Body>
    </div>
    
  )
}

export default App;
