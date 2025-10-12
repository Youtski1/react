import './App.css';
import Header from './layouts/Header/Header';
import Body from './layouts/Body/Body';
import MovieSearch from './sections/MovieSearch/MovieSearch';
import Navigation from './sections/Navigation/Navigation';
import BoardCardMovie from './components/BoardCardMovie/BoardCardMovie';

const movies = [
    {
      id: 1,
      title: "Black Widow",
      grade_movie: 324
    },
    {
      id:2,
      title: "Shang Chi",
      grade_movie: 124
    },
    {
      id: 3,
      title: "Loki",
      grade_movie: 235
    },
    {
      id: 4,
      title: "How I Met Your Mother",
      grade_movie: 123
    },
    {
      id: 5,
      title: "Money Heist",
      grade_movie: 8125
    },
    {
      id: 6,
      title: "Friends",
      grade_movie: 123
    },
    {
      id: 7,
      title: "The Big Bang Theory",
      grade_movie: 12
    },
    {
      id: 8,
      title: "Two And a Half Men",
      grade_movie: 456
    }

]


function App() {

  return (
    <div className='search_page'>
      <Header>
        <Navigation/>
      </Header>
      <Body>
        <MovieSearch/>
        <BoardCardMovie movies={movies}/>
      </Body>
    </div>
    
  )
}

export default App;
