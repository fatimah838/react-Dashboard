import React from "react";
import SidebarLeft from "./components/SidebarLeft";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function App() {
  // Fake data for analytics chart
  const data = [
    { month: "Jan", sales: 4000 },
    { month: "Feb", sales: 3000 },
    { month: "Mar", sales: 5000 },
    { month: "Apr", sales: 4780 },
    { month: "May", sales: 5890 },
    { month: "Jun", sales: 6390 },
    { month: "Jul", sales: 7200 },
  ];

  return (
    <div className="flex">
      {/* Sidebar on left */}
      <SidebarLeft />

      {/* Main content area */}
      <div className="flex-1 p-6 ml-60 bg-gray-100 min-h-screen flex flex-col">
        {/* Dashboard heading */}
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Dashboard Overview
        </h1>

        {/* 3 Horizontal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {/* Card 1 */}
          <div className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">
              Sales Report
            </h2>
            <p className="text-gray-600">Total Sales: $12,450</p>
            <p className="text-gray-600">Monthly Growth: +8.4%</p>
            <p className="text-gray-600">Top Product: Smart Watch</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">
              User Statistics
            </h2>
            <p className="text-gray-600">Total Users: 1,245</p>
            <p className="text-gray-600">Active Users: 830</p>
            <p className="text-gray-600">New Signups: 56 this week</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">
              Orders Summary
            </h2>
            <p className="text-gray-600">Total Orders: 680</p>
            <p className="text-gray-600">Pending: 45</p>
            <p className="text-gray-600">Delivered: 610</p>
          </div>
        </div>

        {/* Analytics Chart Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">
            Sales Analytics
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#4f46e5"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">
            Recent Activities
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li className="border-b pb-2">
              🛒 Order #1024 - Delivered successfully
            </li>
            <li className="border-b pb-2">
              👤 New user <span className="font-semibold">Sarah Ahmed</span> joined
            </li>
            <li className="border-b pb-2">
              💬 Customer feedback received from <span className="font-semibold">Ali Khan</span>
            </li>
            <li>📈 Sales increased by 12% this week</li>
          </ul>
        </div>

        {/* Footer Section */}
        <footer className="mt-auto text-center py-4 border-t text-gray-600">
          © {new Date().getFullYear()} Nexova Hub Dashboard — All Rights Reserved.
        </footer>
      </div>
    </div>
  );
}

export default App;
