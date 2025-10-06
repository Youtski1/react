import './App.css'
import Button from './components/Button/Button'
import Heading from './components/Heading/Heading'
import InputField from './components/InputField/InputField'
import Paragraph from './components/Paragraph/Paragraph'

function App() {

  return (
    <div className='search_page'>
      <div className='search_page__header'>
        
        <Heading
        text={"Поиск"}
        />
        
        <Paragraph
        width={"588px"}
        height={"48px"}
        text={"Введите название фильма, сериала или мультфильма для поиска и добавления в избранное."}
        />
      </div>
      <div className='search_page__body'>
        
        <InputField
        width={"384px"}
        height={"64px"}
        placeholder={"Введите название"}
        />

        <Button
        width={"119px"}
        hight={"56px"}
        text={"Искать"}
        />
      </div>
    </div>
  )
}

export default App
