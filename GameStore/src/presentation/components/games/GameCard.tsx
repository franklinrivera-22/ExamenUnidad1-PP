import type { ReactNode } from "react";

interface Props {
    title: string;
    genre: string;
    price: number;
    available: boolean;
    icon?: ReactNode;
}

export const GameCard = ({ title, genre, price, available, icon }: Props) => {
    return(
         <div className="bg-white rounded-lg shadow-md p-4 " >
            <div className="flex flex-row items-center justify-center gap-3">
            {icon && <span className="text-white">{icon}</span>}
            <div>
                <h2 className="font-bold">{title}</h2>
                <span className="text-gray-700">{genre}</span>

                <div className="mt-2">
                    <span className="text-gray-700">Total: </span>
                    <span>{price}</span>
                </div>
                <div className="mt-2">
                    <span className={`px-2 py-1 text-sm rounded ${available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {available ? 'Disponible' : 'Agotado'}
                    </span>
                </div>
            </div>
            </div>

            <div>
            </div>

        </div>
    )
}