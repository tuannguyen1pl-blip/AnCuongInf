import {Outlet} from "react-router"

import Header from "./Header"
import Footer1 from "./Footer"

function MainLayout() {
    return (
        <div>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer1 />
        </div>
    )
}

export default MainLayout;