import { Routes, Route} from "react-router"
import MainLayout from "../layout/MainLayout"

import HomePage from "../components/pages/HomePage"
import CompanyPage from "../components/pages/CompanyPage"
import InvoicePage from "../components/pages/InvoicePage"
import PaymentPage from "../components/pages/PaymentPage"
import DocumentsPage from "../components/pages/DocumentPages"
import ContactPage from "../components/pages/ContactPage"
import NotFoundPage from "../components/pages/NotFoundPage"


function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="company" element={<CompanyPage />} />
            <Route path="invoice" element={< InvoicePage/>} />
            <Route path="payment" element={< PaymentPage/>} />
            <Route path="documents" element={< DocumentsPage/>} />
            <Route path="contact" element={< ContactPage/>} />
            <Route path="*" element ={<NotFoundPage />} />
            </Route>

        </Routes>
        
    )
}

export default AppRoutes;