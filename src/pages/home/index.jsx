import "./style.css";
import Lixeira from "../../assets/lixeira-icone.jpg";

function Home() {
  const usuario = [
    {
      id: "83",
      nome: "samuel?",
      age: "12",
      email: "samuel@gmail.com",
    },
    {
      id: "54",
      nome: "santini?",
      age: "55",
      email: "santini@gmail.com",
    },
    {
      id: "45",
      nome: "fenrnas?",
      age: "66",
      email: "asdgh@gmail.com",
    },
  ];

  return (
    <div className="formulario">
      <form action="submit">
        <h1>cadastro de usuario</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="Idade" name="idade" type="number" />
        <input placeholder="E-mail" name="email" type="email" />
        <button type="button">cadastrar</button>
      </form>

      {usuario.map((usuario) => (

        <div key={usuario.id} className="cards">
          <div>
            <p>nome: <span>{usuario.nome}</span></p>
            <p>idade: <span>{usuario.idade}</span></p>
            <p>email: <span>{usuario.email}</span></p>
          </div>
          <button>
            <img src={Lixeira} alt="lixeira" width={30} />
          </button>
        </div>
      ))}
    </div>
      
      
  );
}

export default Home;
