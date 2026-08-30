import Navbar from "../components/Navbar";
import UserSidebar from "../components/UserSidebar";
import "../styles/layout.css";

function UserLayout({ children }) {

    return (
        <>
            <Navbar />

            <div className="layout">

                <UserSidebar />

                <div className="main-content">

                    <div className="content">
                        {children}
                    </div>

                </div>

            </div>
        </>
    );
}

export default UserLayout;