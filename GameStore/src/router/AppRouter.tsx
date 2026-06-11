import { Route, Routes } from "react-router"
import { Navbar } from "../presentation/components/layout/Navbar"
import { CatalogPages } from "../presentation/pages/catalog/CatalogPages"
import { HomePage } from "../presentation/pages/home/HomePage"




export const AppRouter = () =>{
    return(
        <div className="min-h-screen bg-gray-200">
            <Navbar />

            <Routes>
                <Route path="/" element={<HomePage/>} />
                <Route path="/catalog" element={<CatalogPages cartCount={0} totalSpent={0} showcart={false} />} />
            </Routes>
        </div>
    )
}