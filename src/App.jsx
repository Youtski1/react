import './App.css';
import Header from './layouts/Header/Header';
import Body from './layouts/Body/Body';
import MovieSearch from './sections/MovieSearch/MovieSearch';
import Navigation from './sections/Navigation/Navigation';

function App() {

  return (
    <div className='search_page'>
      <Header>
        <Navigation/>
      </Header>
      <Body>
        <MovieSearch/>
      </Body>
    </div>
    
  )
}

export default App
