import React, { useState } from "react";
import RevenueTrendChart from '../charts/RevenueTrendChart';
import RevenueDonutChart from '../charts/RevenueDonutChart';
import UploadWidget from '../components/UploadWidget';

export default function Revenue() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="fade-in bg-green-50 p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">💰 Revenue Analytics</h1>

      {/* MENU */}
      <div className="flex flex-wrap gap-3 mb-8">
        <MenuButton text="Overview" onClick={() => setActiveTab("overview")} active={activeTab === "overview"} />
        <MenuButton text="Daily Revenue" onClick={() => setActiveTab("daily")} active={activeTab === "daily"} />
        <MenuButton text="Department Revenue" onClick={() => setActiveTab("department")} active={activeTab === "department"} />
        <MenuButton text="Collections" onClick={() => setActiveTab("collections")} active={activeTab === "collections"} />
        <MenuButton text="Discounts" onClick={() => setActiveTab("discounts")} active={activeTab === "discounts"} />
        <MenuButton text="Refunds" onClick={() => setActiveTab("refunds")} active={activeTab === "refunds"} />
        <MenuButton text="Insurance Revenue" onClick={() => setActiveTab("insurance")} active={activeTab === "insurance"} />
        <MenuButton text="Data Upload" onClick={() => setActiveTab("upload")} active={activeTab === "upload"} />
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-5">
            <Card title="MTD Revenue" value="₹32.79 Cr" icon="📈" />
            <Card title="Yesterday Revenue" value="₹97.86 L" icon="💵" />
            <Card title="Avg Daily Rev" value="₹92.5 L" icon="📊" />
            <Card title="Projected Revenue" value="₹35.2 Cr" icon="🎯" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="col-span-2">
              <RevenueTrendChart />
            </div>
            <div className="col-span-1">
              <RevenueDonutChart />
            </div>
          </div>
        </div>
      )}

      {/* DAILY REVENUE */}
      {activeTab === "daily" && (
        <ReportTable
          title="📅 Daily Revenue Breakdown"
          data={[
            ["OPD Revenue", "₹22.45 L"],
            ["IPD Revenue", "₹56.30 L"],
            ["Pharmacy Revenue", "₹12.11 L"],
            ["Diagnostics", "₹7.00 L"],
            ["Total Yesterday", "₹97.86 L"]
          ]}
        />
      )}

      {/* DEPARTMENT */}
      {activeTab === "department" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <RevenueDonutChart title="Department Revenue Share" />
          <ReportTable
            title="🏆 Top Departments"
            data={[
              ["Cardiology", "₹4.2 Cr"],
              ["Neurology", "₹3.1 Cr"],
              ["Orthopedics", "₹2.8 Cr"],
              ["Oncology", "₹2.5 Cr"]
            ]}
          />
        </div>
      )}

      {/* COLLECTIONS */}
      {activeTab === "collections" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="Cash Collection" value="₹42 L" icon="💵" />
          <Card title="Card/UPI Collection" value="₹38 L" icon="💳" />
          <Card title="Pending TPA" value="₹17 L" icon="⏳" />
        </div>
      )}

      {/* DISCOUNTS */}
      {activeTab === "discounts" && (
        <ReportTable
          title="✂️ Discounts Allowed"
          data={[
            ["Management Discounts", "₹1.2 L"],
            ["Staff Discounts", "₹0.4 L"],
            ["Camp Discounts", "₹2.1 L"],
            ["Total Discounts (MTD)", "₹3.7 L"]
          ]}
        />
      )}

      {/* REFUNDS */}
      {activeTab === "refunds" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🔙 Refunds Processed</h2>
          <table className="w-full text-left text-gray-700">
            <tbody>
              <tr className="border-b"><td className="py-3">Pharmacy Returns</td><td className="py-3 font-bold text-red-500">₹45,000</td></tr>
              <tr className="border-b"><td className="py-3">IPD Deposit Refunds</td><td className="py-3 font-bold text-red-500">₹1,20,000</td></tr>
              <tr><td className="py-3">Advance Cancellations</td><td className="py-3 font-bold text-red-500">₹32,000</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {/* INSURANCE */}
      {activeTab === "insurance" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="TPA Claims Submitted" value="₹2.4 Cr" icon="📤" />
          <Card title="TPA Claims Settled" value="₹1.8 Cr" icon="✅" />
          <Card title="TPA Deductions" value="₹12 L" icon="✂️" />
        </div>
      )}

      {/* UPLOAD */}
      {activeTab === "upload" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <UploadWidget title="Upload Revenue MIS (Excel/CSV)" />
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-4">Required Format</h3>
             <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
               <li>Date (DD-MM-YYYY)</li>
               <li>Department Code</li>
               <li>OPD_Revenue</li>
               <li>IPD_Revenue</li>
               <li>Discount_Amount</li>
             </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuButton({ text, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`shadow-sm px-4 py-2 rounded-lg font-medium transition-colors ${
        active ? "bg-green-600 text-white" : "bg-white text-gray-700 hover:bg-green-100"
      }`}
    >
      {text}
    </button>
  );
}

function Card({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h2 className="text-3xl font-bold text-gray-800 mt-2">{value}</h2>
        </div>
        <div className="text-4xl bg-gray-50 p-2 rounded-lg">{icon}</div>
      </div>
    </div>
  );
}

function ReportTable({ title, data }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-5 text-gray-800">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-gray-700">
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 transition-colors">
                <td className="py-4 px-2">{row[0]}</td>
                <td className="py-4 px-2 font-bold text-gray-900">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
