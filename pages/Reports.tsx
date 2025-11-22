import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Upload } from 'lucide-react';
import Card from '../components/ui/Card';
import DataTable from '../components/tables/DataTable';
import { getReports } from '../api/apiService';
import { Report } from '../types';
import { toast } from 'react-hot-toast';

const Reports: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    getReports().then(setReports);
  }, []);

  const handleDownload = (report: Report) => {
    // Mock PDF Download
    const content = `
      HOSPITAL MANAGEMENT SYSTEM
      --------------------------
      REPORT ID: ${report.id}
      PATIENT: ${report.patientName}
      DOCTOR: ${report.doctorName}
      DATE: ${report.date}
      TYPE: ${report.type}
      RESULT: ${report.result}
      --------------------------
      This is a digitally generated mock report.
    `;
    
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Report_${report.patientName}_${report.date}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success(`Downloading report for ${report.patientName}`);
  };

  const handleUpload = () => {
    toast.success("Mock upload: File added to system");
  };

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-heading font-bold text-slate-800 dark:text-white">Medical Reports</h1>
        <button 
          onClick={handleUpload}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          <Upload size={18} />
          Upload Report
        </button>
      </div>

      <Card noPadding>
        <div className="p-6">
            <DataTable<Report>
            columns={[
                { key: 'patientName', label: 'Patient', sortable: true },
                { key: 'type', label: 'Test Type', sortable: true },
                { key: 'date', label: 'Date', sortable: true },
                { key: 'doctorName', label: 'Prescribed By', sortable: true },
                { key: 'result', label: 'Result', render: (item) => (
                <span className={`font-medium ${
                    item.result === 'Normal' || item.result === 'Clear' ? 'text-green-500' : 
                    item.result === 'High' || item.result === 'Infection' ? 'text-red-500' : 'text-amber-500'
                }`}>
                    {item.result}
                </span>
                )},
            ]}
            data={reports}
            searchKeys={['patientName', 'type', 'doctorName']}
            actions={(item) => (
                <button 
                onClick={(e) => { e.stopPropagation(); handleDownload(item); }}
                className="p-2 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                title="Download PDF"
                >
                <Download size={18} />
                </button>
            )}
            />
        </div>
      </Card>
    </motion.div>
  );
};

export default Reports;