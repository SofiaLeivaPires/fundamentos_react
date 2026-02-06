// Por conversão funções devem ser por arrow function
import MyComponent  from "./MyComponent";

const FirstComponent = () => {
    return (

        <div>
            
            <h1>Meu primeiro Componente</h1>
            <p className="texto">meu texto</p>
            <MyComponent/>
        </div>
    )
}

export default FirstComponent;