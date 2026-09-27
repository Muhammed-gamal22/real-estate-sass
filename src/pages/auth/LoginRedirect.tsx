import { Navigate, useParams } from "react-router-dom";

function LoginRedirect() {
  const { id } = useParams();
  return <Navigate to={`/login/${id}`} replace />;
}

export default LoginRedirect;