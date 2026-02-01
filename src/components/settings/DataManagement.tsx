import React, { useRef } from 'react';
import { useMoneyManager } from '../../context/MoneyManagerContext';
import * as XLSX from 'xlsx';
import { Download, Upload, AlertCircle } from 'lucide-react';
import type { AppState } from '../../types';

export const DataManagement: React.FC = () => {
    const { state, importData } = useMoneyManager();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleExport = () => {
        const wb = XLSX.utils.book_new();

        const addSheet = (data: any[], name: string) => {
            if (data.length > 0) {
                const ws = XLSX.utils.json_to_sheet(data);
                XLSX.utils.book_append_sheet(wb, ws, name);
            }
        };

        addSheet(state.stocks, 'Stocks');
        addSheet(state.mutualFunds, 'MutualFunds');
        addSheet(state.fdrs, 'FDR');
        addSheet(state.dps, 'DPS');
        addSheet(state.sanchaypatras.map(i => ({ ...i, issueDate: i.issueDate, maturityDate: i.maturityDate })), 'Sanchaypatra'); // Ensure dates are strings
        addSheet(state.cash, 'Cash');

        XLSX.writeFile(wb, `InvestTrack_Backup_${new Date().toISOString().split('T')[0]}.xlsx`);
    };

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                const bstr = evt.target?.result;
                const wb = XLSX.read(bstr, { type: 'binary' });

                // Let's reset to empty structure first to avoid duplicates if replacing
                const emptyState: AppState = { stocks: [], mutualFunds: [], fdrs: [], dps: [], sanchaypatras: [], cash: [] };

                const sheetMap: Record<string, keyof AppState> = {
                    'Stocks': 'stocks',
                    'MutualFunds': 'mutualFunds',
                    'FDR': 'fdrs',
                    'DPS': 'dps',
                    'Sanchaypatra': 'sanchaypatras',
                    'Cash': 'cash'
                };

                Object.keys(sheetMap).forEach(sheetName => {
                    if (wb.Sheets[sheetName]) {
                        const data = XLSX.utils.sheet_to_json(wb.Sheets[sheetName]);
                        // Basic casting, strictly we should validate structure
                        if (data && Array.isArray(data)) {
                            // @ts-ignore - Dynamic key assignment
                            emptyState[sheetMap[sheetName]] = data;
                        }
                    }
                });

                if (confirm('This will replace your current data with the imported data. Are you sure?')) {
                    importData(emptyState);
                    alert('Data imported successfully!');
                }
            } catch (error) {
                console.error("Import Error", error);
                alert('Failed to import file. Please ensure it is a valid backup file.');
            }
            if (fileInputRef.current) fileInputRef.current.value = '';
        };
        reader.readAsBinaryString(file);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Data Management</h3>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <AlertCircle className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-blue-700">
                            Download a backup of your data or restore from a previously saved Excel file.
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                    <Download size={18} />
                    Export to Excel
                </button>

                <div className="relative">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImport}
                        accept=".xlsx, .xls"
                        className="hidden"
                        id="file-upload"
                    />
                    <label
                        htmlFor="file-upload"
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                        <Upload size={18} />
                        Import from Excel
                    </label>
                </div>
            </div>
        </div>
    );
};
