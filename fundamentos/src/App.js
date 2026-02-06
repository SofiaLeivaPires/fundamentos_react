// components
import FirstComponent from './components/firstComponent'
import MyComponent from './components/MyComponent';
import TemplateExpressions from './components/TemplateExpressions';
import Events from './components/Events';


// Seção styles/CSS
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Fundamentos React</h1>
      <FirstComponent/>
        <TemplateExpressions/>
        <MyComponent/>
        <Events/>
    </div>
  );
}

export default App;
