import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import AuthGuard from "../auth/AuthGuard";
import PublicRoute from "../auth/PublicRoute";
import ShowPreview from "../components/layouts/publicaciones/ShowPreview";
import MesaAyuda from "../pages/MesaAyuda";
import Productos from "../pages/Productos";
import PageComingSoon from "../pages/PageComingSoon";
import Error404Page from "../pages/Error404Page";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthGuard><Home /></AuthGuard>} />
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/mesa_ayuda" element={<AuthGuard><MesaAyuda /></AuthGuard>} />
        <Route path="/configuraciones" element={<AuthGuard><PageComingSoon /></AuthGuard>} />
        <Route path="/productos/:id" element={<AuthGuard><Productos /></AuthGuard>} />
        <Route path="/publicacion/:idPublicacion" element={<AuthGuard><ShowPreview /></AuthGuard>} />
        <Route path="*" element={<Error404Page/>} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
