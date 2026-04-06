import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import "../../styles/home.css";
import napo from "../../img/napolitana.jpg";
import espa from "../../img/española.jpg";
import peppe from "../../img/pepperoni.jpeg"

const Home = () => {
  return (
    <div>
      <Header />
      <div className="pizzas-container">

        <CardPizza
          name="Napolitana"
          price={5950}
          ingredients={["mozzarella", "tomates", "jamón", "orégano"]}
          img={napo}
          
        />

        <CardPizza
          name="Española"
          price={6950}
          ingredients={["mozzarella", "gorgonzola", "parmesano", "provolone"]}
          img={espa}
        />

        <CardPizza
          name="Pepperoni"
          price={6950}
          ingredients={["mozzarella", "pepperoni", "orégano", "albahaca"]}
          img={peppe}
        />
      </div>

    </div>
  );
};

export default Home;