import React, { useState } from "react";
import PharmacyChart from '../charts/PharmacyChart';
import UploadWidget from '../components/UploadWidget';

export default function Pharmacy() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="fade-in bg-green-50 p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">💊 Pharmacy Operations</h1>

      {/* MENU */}
      <div className="flex flex-wrap gap-3 mb-8">
        <MenuButton text="Overview" onClick={() => setActiveTab("overview")} active={activeTab === "overview"} />
        <MenuButton text="Daily Sales" onClick={() => setActiveTab("sales")} active={activeTab === "sales"} />
        <MenuButton text="Inventory Alerts" onClick={() => setActiveTab("inventory")} active={activeTab === "inventory"} />
        <MenuButton text="Near Expiry" onClick={() => setActiveTab("expiry")} active={activeTab === "expiry"} />
        <MenuButton text="Refunds" onClick={() => setActiveTab("refunds")} active={activeTab === "refunds"} />
        <MenuButton text="Data Upload" onClick={() => setActiveTab("upload")} active={activeTab === "upload"} />
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-5">
            <Card title="Today's Collection" value="₹18.11 L" icon="💳" />
            <Card title="Total Bills" value="842" icon="🧾" />
            <Card title="Avg Bill Value" value="₹2,150" icon="📊" />
            <Card title="IPD Indents" value="145" icon="🏥" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PharmacyChart />
            <ReportTable
              title="⚠️ Stock Alerts"
              data={[
                ["Paracetamol 500mg", "Low Stock (Reorder Level Reached)"],
                ["Insulin Syringes", "Out of Stock (Emergency Restock)"],
                ["Near Expiry Items", "12 Batches expiring this month"]
              ]}
            />
          </div>
        </div>
      )}

      {/* SALES */}
      {activeTab === "sales" && (
        <ReportTable
          title="📈 Daily Sales Breakdown"
          data={[
            ["OPD Pharmacy Sales", "₹11.50 L"],
            ["IPD Pharmacy Sales", "₹6.61 L"],
            ["Cash Collection", "₹7.11 L"],
            ["Card/UPI Collection", "₹11.00 L"]
          ]}
        />
      )}

      {/* INVENTORY */}
      {activeTab === "inventory" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">📦 Inventory Status</h2>
          <table className="w-full text-left text-gray-700">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-2">Category</th>
                <th className="py-3 px-2">Stock Value</th>
                <th className="py-3 px-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-3 px-2">Antibiotics</td><td className="py-3 px-2 font-bold">₹12.5 L</td><td className="py-3 px-2 text-green-600">Optimal</td></tr>
              <tr className="border-b"><td className="py-3 px-2">Cardiovascular</td><td className="py-3 px-2 font-bold">₹8.2 L</td><td className="py-3 px-2 text-green-600">Optimal</td></tr>
              <tr className="border-b"><td className="py-3 px-2">Analgesics</td><td className="py-3 px-2 font-bold">₹2.1 L</td><td className="py-3 px-2 text-red-500">Low Stock</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {/* EXPIRY */}
      {activeTab === "expiry" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="Expiring in 30 Days" value="12 Batches" icon="⚠️" />
          <Card title="Expiring in 90 Days" value="45 Batches" icon="📅" />
          <Card title="Value at Risk" value="₹1.2 L" icon="📉" />
        </div>
      )}

      {/* REFUNDS */}
      {activeTab === "refunds" && (
        <ReportTable
          title="🔙 Pharmacy Returns & Refunds"
          data={[
            ["OPD Returns", "₹22,500 (15 Bills)"],
            ["IPD Returns (Discharge)", "₹45,000 (8 Bills)"],
            ["Total Refund Value", "₹67,500"],
            ["Return Rate", "3.7% of Sales"]
          ]}
        />
      )}

      {/* UPLOAD */}
      {activeTab === "upload" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <UploadWidget title="Upload Pharmacy Collections/Stock Data" />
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
