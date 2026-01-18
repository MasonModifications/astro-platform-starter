import React, { useEffect, useState } from 'react';

type Employee = {
    id: string;
    name: string;
    role: string;
    status: 'Active' | 'On Scene' | 'Busy' | 'Off Duty';
    notes: string;
};

type StatusData = {
    employees: Employee[];
    highlightedInfo: string;
};

const STATUS_COLORS = {
    'Active': 'bg-green-500',
    'On Scene': 'bg-blue-500',
    'Busy': 'bg-red-500',
    'Off Duty': 'bg-slate-600'
};

export default function EmployeeStatus() {
    const [data, setData] = useState<StatusData | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const res = await fetch('/api/status');
            if (res.ok) {
                const json = await res.json();
                setData(json);
            }
        } catch (error) {
            console.error('Failed to fetch status', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // Update every 5 seconds
        return () => clearInterval(interval);
    }, []);

    if (loading) return <div className="p-4 text-center text-slate-400 animate-pulse">Loading status...</div>;
    if (!data) return <div className="p-4 text-center text-red-400">Status unavailable</div>;

    return (
        <div className="bg-slate-800 rounded-lg shadow-xl overflow-hidden border border-slate-700">
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-700 flex justify-between items-center">
                <h3 className="text-lg font-bold text-cyan-400 uppercase tracking-wider">Turbo Tune Employees</h3>
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                </span>
            </div>
            
            {data.highlightedInfo && (
                <div className="px-4 py-3 bg-cyan-900/30 border-b border-cyan-900/50 text-cyan-200 text-sm italic">
                    <span className="font-bold not-italic mr-1">Notice:</span> {data.highlightedInfo}
                </div>
            )}

            <div className="divide-y divide-slate-700">
                {data.employees.map((emp) => (
                    <div key={emp.id} className="px-4 py-3 hover:bg-slate-700/50 transition-colors flex items-center justify-between group">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-medium text-white truncate">{emp.name}</p>
                                <span className="text-xs text-slate-500 font-mono">[{emp.id}]</span>
                            </div>
                            <p className="text-xs text-slate-400 truncate">{emp.role}</p>
                            {emp.notes && <p className="text-xs text-yellow-500/80 mt-1">{emp.notes}</p>}
                        </div>
                        <div className="flex items-center gap-2 ml-2">
                             <span className={`px-2 py-1 text-xs rounded-full font-bold text-white shadow-sm ${STATUS_COLORS[emp.status] || 'bg-gray-500'}`}>
                                {emp.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
             <div className="px-4 py-2 bg-slate-900 text-xs text-slate-500 text-center border-t border-slate-700">
                Live Updates Active
            </div>
        </div>
    );
}
