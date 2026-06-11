
import { Link } from "react-router"
import { GameCard } from "../../components/games/GameCard"


export const HomePage = () => {
    return(
        <div className="p-4">
            <h1 className="text-3xl text-black font-bold mb-4">
               Bienvenidos a Game Store
            </h1>

            {/* Cards de estadisticas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 justify-center text-1xl text-blue-800">
                <GameCard price={120} title="Juegos Disponibles"  genre={""} available={true} />
                <GameCard price={24} title="Ofertas Activas" genre={""} available={true} />
            </div>

            <div>
                <Link className=" grid-cols-1 flex gap-1 items-center px-1 py-2 rounded-md text-1xl bg-blue-900
                         text-white" to="/catalog"> ver Catalogo</Link>
            </div>
        </div>
    )
}