import { Navigate, useParams } from "react-router-dom";

function DashboardRedirect() {
  const { id } = useParams();
  return <Navigate to={`/companies/${id}`} replace />;
}

export default DashboardRedirect;