
import PropertiesTypes from "./Dashboard/PropertiesTypes";
import SalesAndClients from "./Dashboard/SalesAndClients";

const monthlyData = [
  { name: "يناير", مبيعات: 24, عملاء: 40 },
  { name: "فبراير", مبيعات: 18, عملاء: 32 },
  { name: "مارس", مبيعات: 32, عملاء: 45 },
  { name: "أبريل", مبيعات: 27, عملاء: 38 },
  { name: "مايو", مبيعات: 40, عملاء: 55 },
  { name: "يونيو", مبيعات: 35, عملاء: 48 },
];

// const pieData = [
//   { name: "شقق", value: 45 },
//   { name: "فيلات", value: 25 },
//   { name: "تجاري", value: 18 },
//   { name: "أراضي", value: 12 },
// ];



const DashboardCharts = () => {


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <SalesAndClients />
      <PropertiesTypes />
    </div>
  );
};

export default DashboardCharts;
