import React from 'react'
import DashboardHeader from '@/components/DashboardHeader'
import DashboardSidebar from '@/components/DashboardSidebar'
import { Outlet, useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const PagesLayoutWrapper = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const params = useParams();
  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      localStorage.setItem("token", token);
      // navigate(`/companies/${params.id}`, { replace: true });
    }
    // if(!token){
    //   navigate(`/login/${params.id}`);
    // }
  }, [params.id]);

  
  return (
    <div className="min-h-screen  bg-background font-body">
      <DashboardSidebar />
      <main className="p-6 mr-64 lg:p-8 transition-all duration-300">
        <DashboardHeader />
        <Outlet />
      </main>
    </div>
  )
}

export default PagesLayoutWrapper