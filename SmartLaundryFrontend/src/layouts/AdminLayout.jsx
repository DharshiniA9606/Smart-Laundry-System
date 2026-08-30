import Navbar from "../components/Navbar";
import AdminSidebar from "../components/AdminSidebar";
import "../styles/layout.css";

function AdminLayout({ children }) {

    return (
        <>
            <Navbar />

            <div className="layout">

                <AdminSidebar />

                <div className="main-content">

                    <div className="content">
                        {children}
                    </div>

                </div>

            </div>
        </>
    );

}

export default AdminLayout;