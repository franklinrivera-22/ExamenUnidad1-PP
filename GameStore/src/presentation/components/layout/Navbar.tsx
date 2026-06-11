import { Link } from "react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        console.log({isMenuOpen}); 
    }

    return (
        <nav className = "bg-blue-950 text-white shadow-md">
            <div className = "max-w-7xl mx-auto px-4">
               <div className = "flex justify-between h-16">
                    {/* logo y titulo */}
                    <div className = "flex items-center">
                        <span className = "font-bold text-xl">
                            Game Store
                        </span>
                    </div>
                    {/* Fin Logo y Titulo */}
                    <div className="hidden md:flex items-center space-x-4">
                        
                        <Link className="flex gap-1 items-center px-3 py-2 rounded-md text-sm bg-blue-900
                         text-white" to="/">Inicio</Link>
                        
                        <Link className="flex gap-1 items-center px-3 py-2 rounded-md text-sm bg-blue-900
                         text-white" to="/catalog">Catalogo</Link>
                    </div>
             
                    <div className ="md:hidden flex items-center">
                        <button 
                            onClick={toggleMenu}
                            className="text-white hover:text-blue-200 focus:outline-none">
                            
                            {isMenuOpen  ? <X /> : <Menu />}
                        </button>
                    </div>

                     {isMenuOpen && (
                        <div className="md:hidden">
                            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                                <Link to="/">Inicio</Link>
                                <Link to="/catalog">Catalogo</Link>
                            </div>
                        </div>
                    )}

               </div>
            </div>
        </nav>
    );
}