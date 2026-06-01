import React, { useState } from "react";
import OccupancyChart from '../charts/OccupancyChart';
import UploadWidget from '../components/UploadWidget';

export default function BedManagement() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="fade-in bg-green-50 p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">🛏️ Bed Management</h1>

      {/* MENU */}
      <div className="flex flex-wrap gap-3 mb-8">
        <MenuButton text="Overview" onClick={() => setActiveTab("overview")} active={activeTab === "overview"} />
        <MenuButton text="ICU Occupancy" onClick={() => setActiveTab("icu")} active={activeTab === "icu"} />
        <MenuButton text="General Ward" onClick={() => setActiveTab("ward")} active={activeTab === "ward"} />
        <MenuButton text="Deluxe Rooms" onClick={() => setActiveTab("deluxe")} active={activeTab === "deluxe"} />
        <MenuButton text="Ventilator Usage" onClick={() => setActiveTab("ventilator")} active={activeTab === "ventilator"} />
        <MenuButton text="Availability Status" onClick={() => setActiveTab("availability")} active={activeTab === "availability"} />
        <MenuButton text="Data Upload" onClick={() => setActiveTab("upload")} active={activeTab === "upload"} />
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-5">
            <Card title="Total Beds" value="850" icon="🛏️" />
            <Card title="Overall Occupancy" value="86%" icon="📊" />
            <Card title="Available Beds" value="119" icon="✅" />
            <Card title="Turnover Rate" value="2.4 Days" icon="🔄" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OccupancyChart />
            <ReportTable
              title="🔴 Critical Bed Alerts"
              data={[
                ["Medical ICU", "100% Full (0 Available)"],
                ["Surgical ICU", "95% Full (1 Available)"],
                ["NICU", "90% Full (2 Available)"]
              ]}
            />
          </div>
        </div>
      )}

      {/* ICU OCCUPANCY */}
      {activeTab === "icu" && (
        <ReportTable
          title="🚨 ICU Status Breakdown"
          data={[
            ["Medical ICU", "20/20 Occupied"],
            ["Surgical ICU", "19/20 Occupied"],
            ["Neuro ICU", "12/15 Occupied"],
            ["Cardiac ICU (CCU)", "14/15 Occupied"],
            ["NICU / PICU", "18/20 Occupied"]
          ]}
        />
      )}

      {/* GENERAL WARD */}
      {activeTab === "ward" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="Ward Capacity" value="500" icon="🏢" />
          <Card title="Ward Occupancy" value="82%" icon="📉" />
          <Card title="Discharges Expected" value="45" icon="📤" />
        </div>
      )}

      {/* DELUXE ROOMS */}
      {activeTab === "deluxe" && (
        <ReportTable
          title="🏨 Private & Deluxe Rooms"
          data={[
            ["Super Deluxe Rooms", "15/20 Occupied"],
            ["Deluxe Rooms", "40/50 Occupied"],
            ["Twin Sharing", "80/100 Occupied"],
            ["Revenue Impact", "₹4.5 L/Day"]
          ]}
        />
      )}

      {/* VENTILATOR USAGE */}
      {activeTab === "ventilator" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🫁 Ventilator & Equipment Status</h2>
          <div className="grid grid-cols-2 gap-8 text-gray-700">
            <div>
              <p className="flex justify-between py-2 border-b"><span>Total Ventilators</span> <span className="font-bold">40</span></p>
              <p className="flex justify-between py-2 border-b"><span>In Use</span> <span className="font-bold text-red-500">32</span></p>
              <p className="flex justify-between py-2 border-b"><span>Available</span> <span className="font-bold text-green-600">6</span></p>
              <p className="flex justify-between py-2"><span>Under Maintenance</span> <span className="font-bold text-orange-500">2</span></p>
            </div>
          </div>
        </div>
      )}

      {/* AVAILABILITY STATUS */}
      {activeTab === "availability" && (
        <ReportTable
          title="✅ Live Bed Availability"
          data={[
            ["General Ward (Male)", "15 Beds Available"],
            ["General Ward (Female)", "12 Beds Available"],
            ["Orthopedic Ward", "5 Beds Available"],
            ["Maternity Ward", "8 Beds Available"]
          ]}
        />
      )}

      {/* UPLOAD */}
      {activeTab === "upload" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <UploadWidget title="Upload Daily Census Report" />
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
