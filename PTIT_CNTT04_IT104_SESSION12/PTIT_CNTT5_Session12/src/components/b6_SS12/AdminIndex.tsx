const AdminIndex = () => {
  return (
    <div className="admin-index ">
      <Header />
      <p className="max-box">
        <Menu />
        <p className="min-box">
          <Main />
          <Footer />
        </p>
      </p>
    </div>
  );
};
import "../css/adminIndex.css";
import Header from "./Header";
import Menu from "./Menu";
import Main from "./Main";
import Footer from "./Footer";
export default AdminIndex;
