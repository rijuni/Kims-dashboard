import React, { useState } from "react";
import PatientChart from '../charts/PatientChart';
import UploadWidget from '../components/UploadWidget';

export default function Patients() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="fade-in bg-green-50 p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-6">👨⚕️ Patient Analytics</h1>

      {/* MENU */}
      <div className="flex flex-wrap gap-3 mb-8">
        <MenuButton text="Overview" onClick={() => setActiveTab("overview")} active={activeTab === "overview"} />
        <MenuButton text="OP Patients" onClick={() => setActiveTab("opd")} active={activeTab === "opd"} />
        <MenuButton text="IP Patients" onClick={() => setActiveTab("ipd")} active={activeTab === "ipd"} />
        <MenuButton text="New vs Repeat" onClick={() => setActiveTab("retention")} active={activeTab === "retention"} />
        <MenuButton text="Demographics" onClick={() => setActiveTab("demographics")} active={activeTab === "demographics"} />
        <MenuButton text="Doctor Load" onClick={() => setActiveTab("doctor")} active={activeTab === "doctor"} />
        <MenuButton text="Data Upload" onClick={() => setActiveTab("upload")} active={activeTab === "upload"} />
      </div>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-5">
            <Card title="Total Visits (MTD)" value="12,407" icon="🏥" />
            <Card title="OPD Visits" value="5,589" icon="🚶" />
            <Card title="IPD Admissions" value="1,245" icon="🛏️" />
            <Card title="Emergency Cases" value="284" icon="🚑" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PatientChart />
            <ReportTable
              title="🏆 Top Specialties by Footfall"
              data={[
                ["General Medicine", "3,420"],
                ["Pediatrics", "2,150"],
                ["Orthopedics", "1,840"],
                ["Cardiology", "1,200"]
              ]}
            />
          </div>
        </div>
      )}

      {/* OPD */}
      {activeTab === "opd" && (
        <ReportTable
          title="🚶 OP Patient Analytics"
          data={[
            ["Average Daily OPD", "420"],
            ["Peak OPD Hour", "10:00 AM - 12:00 PM"],
            ["Avg Wait Time", "18 Mins"],
            ["Conversion to IPD", "12%"]
          ]}
        />
      )}

      {/* IPD */}
      {activeTab === "ipd" && (
        <ReportTable
          title="🛏️ IP Patient Analytics"
          data={[
            ["Current Inpatients", "482"],
            ["Avg Length of Stay", "4.2 Days"],
            ["Discharges Today", "45"],
            ["Planned Admissions", "32"]
          ]}
        />
      )}

      {/* NEW VS REPEAT */}
      {activeTab === "retention" && (
        <div className="grid md:grid-cols-3 gap-5">
          <Card title="New Patients" value="45%" icon="🆕" />
          <Card title="Repeat Patients" value="55%" icon="🔄" />
          <Card title="Patient Satisfaction" value="4.6/5" icon="⭐" />
        </div>
      )}

      {/* DEMOGRAPHICS */}
      {activeTab === "demographics" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-2xl font-bold mb-5 text-gray-800">📊 Age & Gender Distribution</h2>
          <div className="grid grid-cols-2 gap-8 text-gray-700">
            <div>
              <h3 className="font-bold mb-3 border-b pb-2">By Gender</h3>
              <p className="flex justify-between py-2"><span>Male</span> <span className="font-bold">52%</span></p>
              <p className="flex justify-between py-2"><span>Female</span> <span className="font-bold">48%</span></p>
            </div>
            <div>
              <h3 className="font-bold mb-3 border-b pb-2">By Age Group</h3>
              <p className="flex justify-between py-2"><span>0-18 Years</span> <span className="font-bold">15%</span></p>
              <p className="flex justify-between py-2"><span>19-45 Years</span> <span className="font-bold">35%</span></p>
              <p className="flex justify-between py-2"><span>46-60 Years</span> <span className="font-bold">28%</span></p>
              <p className="flex justify-between py-2"><span>60+ Years</span> <span className="font-bold">22%</span></p>
            </div>
          </div>
        </div>
      )}

      {/* DOCTOR LOAD */}
      {activeTab === "doctor" && (
        <ReportTable
          title="👨⚕️ Top Doctor Consulting Load"
          data={[
            ["Dr. Sharma (Cardiology)", "42 Patients/Day"],
            ["Dr. Patel (Pediatrics)", "38 Patients/Day"],
            ["Dr. Rao (General)", "55 Patients/Day"],
            ["Dr. Mohanty (Ortho)", "30 Patients/Day"]
          ]}
        />
      )}

      {/* UPLOAD */}
      {activeTab === "upload" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <UploadWidget title="Upload Patient Registration Data" />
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
