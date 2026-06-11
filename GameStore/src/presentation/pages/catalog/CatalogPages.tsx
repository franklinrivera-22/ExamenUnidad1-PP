
import { GameCard } from "../../components/games/GameCard";
import { ShoppingCart, Gamepad } from "lucide-react";

interface Props {
    cartCount: number;
    totalSpent: number;
    showcart: boolean;
}

export const CatalogPages = ({ cartCount = 0, totalSpent = 0, showcart = false }: Props) => {
    return (
        <div className="p-4">
            <h1 className="text-3xl text-blue font-bold mb-4">
                Catalgo de Juegos
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <GameCard price={59.99} title="Fifa 20" icon={<Gamepad size={48} />} genre={""} available={true} />
                <GameCard price={30} title="Call Of Duty" icon={<Gamepad size={48} />} genre={""} available={true} />
                <GameCard price={30} title="Fornite" icon={<Gamepad size={48} />} genre={""} available={true} />
                {showcart && (
                    <div>
                        <GameCard price={cartCount} title="Agregar al carrito" icon={<ShoppingCart size={48} />} genre={""} available={true} />
                        <GameCard price={cartCount} title="Vaciar Carrito"  genre={""} available={true} />
                        <GameCard price={totalSpent} title="Ver Resumen"  genre={""} available={true} />
                    </div>
                )}


                
            </div>
        </div>
    );
};