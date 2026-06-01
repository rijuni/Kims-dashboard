import React, { useState } from "react";

export default function Operations() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="fade-in bg-green-50 p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">
        📈 Operations Command Center
      </h1>

      {/* MENU */}
      <div className="flex flex-wrap gap-3 mb-8">
        <MenuButton text="Overview" onClick={() => setActiveTab("overview")} active={activeTab === "overview"} />
        <MenuButton text="Doctor Utilization" onClick={() => setActiveTab("doctor")} active={activeTab === "doctor"} />
        <MenuButton text="Admission Trend" onClick={() => setActiveTab("admission")} active={activeTab === "admission"} />
        <MenuButton text="ALOS" onClick={() => setActiveTab("alos")} active={activeTab === "alos"} />
        <MenuButton text="Emergency" onClick={() => setActiveTab("emergency")} active={activeTab === "emergency"} />
        <MenuButton text="Peak Hours" onClick={() => setActiveTab("peak")} active={activeTab === "peak"} />
        <MenuButton text="Insurance" onClick={() => setActiveTab("insurance")} active={activeTab === "insurance"} />
        <MenuButton text="Department Efficiency" onClick={() => setActiveTab("department")} active={activeTab === "department"} />
        <MenuButton text="Upload" onClick={() => setActiveTab("upload")} active={activeTab === "upload"} />
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <>
          <div className="grid md:grid-cols-4 gap-5">
            <Card title="Doctor Utilization" value="87%" icon="👨⚕️" />
            <Card title="Admissions" value="620" icon="📥" />
            <Card title="ALOS" value="4.2 Days" icon="⏳" />
            <Card title="Emergency" value="284" icon="🚑" />
            <Card title="Insurance Claims" value="₹18 Cr" icon="📑" />
            <Card title="Discharges" value="582" icon="📤" />
            <Card title="Occupancy" value="86%" icon="🛏️" />
            <Card title="Efficiency" value="92%" icon="🏆" />
          </div>

          {/* ALERTS */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-8">
            <h2 className="text-2xl font-bold mb-5 text-gray-800">
              🚨 Executive Alerts
            </h2>
            <div className="space-y-3">
              <Alert text="ICU Occupancy Above 90%" color="red" />
              <Alert text="Emergency Load Increasing" color="orange" />
              <Alert text="48 Pending Lab Reports" color="orange" />
              <Alert text="12 Medicines Near Expiry" color="orange" />
              <Alert text="Revenue Target Achieved" color="green" />
            </div>
          </div>
        </>
      )}

      {/* DOCTOR */}
      {activeTab === "doctor" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">👨⚕️ Doctor Utilization</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="py-3">Doctor</th>
                  <th className="py-3">Patients</th>
                  <th className="py-3">Utilization</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b"><td className="py-3">Dr Sharma</td><td className="py-3">142</td><td className="py-3 text-green-600 font-bold">94%</td></tr>
                <tr className="border-b"><td className="py-3">Dr Rao</td><td className="py-3">118</td><td className="py-3 text-green-600 font-bold">88%</td></tr>
                <tr className="border-b"><td className="py-3">Dr Patel</td><td className="py-3">103</td><td className="py-3 text-orange-500 font-bold">81%</td></tr>
                <tr><td className="py-3">Dr Mohanty</td><td className="py-3">96</td><td className="py-3 text-red-500 font-bold">75%</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADMISSION */}
      {activeTab === "admission" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="Admissions" value="620" icon="📥" />
          <Card title="Discharges" value="582" icon="📤" />
          <Card title="Net Change" value="+38" icon="📈" />
        </div>
      )}

      {/* ALOS */}
      {activeTab === "alos" && (
        <div className="grid md:grid-cols-4 gap-5">
          <Card title="Hospital ALOS" value="4.2 Days" icon="⏳" />
          <Card title="ICU ALOS" value="7.1 Days" icon="🚨" />
          <Card title="Cardiology" value="4.5 Days" icon="❤️" />
          <Card title="Orthopedics" value="5.2 Days" icon="🦴" />
        </div>
      )}

      {/* EMERGENCY */}
      {activeTab === "emergency" && (
        <div className="grid md:grid-cols-4 gap-5">
          <Card title="Emergency Cases" value="284" icon="🚑" />
          <Card title="Critical" value="34" icon="🔴" />
          <Card title="Observation" value="61" icon="🟡" />
          <Card title="ER Admissions" value="72" icon="🏥" />
        </div>
      )}

      {/* PEAK HOURS */}
      {activeTab === "peak" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🕒 Peak Hour Analytics</h2>
          <table className="w-full text-left text-gray-700">
            <tbody>
              <tr className="border-b"><td className="py-3">8 AM</td><td className="py-3 font-bold">52</td></tr>
              <tr className="border-b"><td className="py-3">9 AM</td><td className="py-3 font-bold">86</td></tr>
              <tr className="border-b"><td className="py-3">10 AM</td><td className="py-3 font-bold">128</td></tr>
              <tr className="border-b"><td className="py-3">11 AM</td><td className="py-3 font-bold">154</td></tr>
              <tr className="border-b"><td className="py-3">12 PM</td><td className="py-3 font-bold">143</td></tr>
              <tr><td className="py-3">1 PM</td><td className="py-3 font-bold">118</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {/* INSURANCE */}
      {activeTab === "insurance" && (
        <div className="grid md:grid-cols-4 gap-5">
          <Card title="Total Claims" value="₹18 Cr" icon="📑" />
          <Card title="Approved" value="₹15 Cr" icon="✅" />
          <Card title="Pending" value="₹2 Cr" icon="⏳" />
          <Card title="Rejected" value="₹1 Cr" icon="❌" />
        </div>
      )}

      {/* DEPARTMENT */}
      {activeTab === "department" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">🏆 Department Efficiency</h2>
          <table className="w-full text-left text-gray-700">
            <tbody>
              <tr className="border-b"><td className="py-3">Cardiology</td><td className="py-3 font-bold text-green-600">96%</td></tr>
              <tr className="border-b"><td className="py-3">Orthopedics</td><td className="py-3 font-bold text-green-600">91%</td></tr>
              <tr className="border-b"><td className="py-3">Neurology</td><td className="py-3 font-bold text-green-600">88%</td></tr>
              <tr className="border-b"><td className="py-3">Radiology</td><td className="py-3 font-bold text-orange-500">84%</td></tr>
              <tr><td className="py-3">Emergency</td><td className="py-3 font-bold text-orange-500">82%</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {/* UPLOAD */}
      {activeTab === "upload" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">📤 Upload Operations MIS</h2>
          <input type="file" className="border p-3 rounded-lg text-gray-700 bg-gray-50 w-full md:w-auto" />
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
        active 
          ? "bg-green-600 text-white" 
          : "bg-white text-gray-700 hover:bg-green-100"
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

function Alert({ text, color }) {
  const colors = {
    red: "bg-red-50 text-red-700 border border-red-200",
    orange: "bg-orange-50 text-orange-700 border border-orange-200",
    green: "bg-green-50 text-green-700 border border-green-200"
  };

  return (
    <div className={`p-4 rounded-lg font-medium flex items-center gap-3 ${colors[color]}`}>
      <span>{color === 'red' ? '🚨' : color === 'orange' ? '⚠️' : '✅'}</span>
      {text}
    </div>
  );
}
