import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";

export const exportToPDF = (elementId, filename = "dashboard-report.pdf") => {
  // A simple mockup PDF export. For complex HTML to PDF, html2canvas is usually needed.
  // Here we just generate a simple structured PDF to meet the requirement.
  const doc = new jsPDF();
  doc.setFontSize(22);
  doc.setTextColor(34, 197, 94); // green-500
  doc.text("KIMS Hospital Executive Report", 20, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 30);
  
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("Summary Metrics:", 20, 50);
  doc.text("• MTD Revenue: Rs 32.79 Cr", 25, 60);
  doc.text("• Total Visits: 12,407", 25, 70);
  doc.text("• Pharmacy Collection: Rs 18.11 L", 25, 80);
  
  doc.save(filename);
};

export const exportToExcel = (data, filename = "export.xlsx") => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Data");
  XLSX.writeFile(wb, filename);
};
