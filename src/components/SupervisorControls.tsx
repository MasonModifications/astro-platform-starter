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

export default function SupervisorControls() {
    const [data, setData] = useState<StatusData | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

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
    }, []);

    const updateEmployee = (index: number, field: keyof Employee, value: string) => {
        if (!data) return;
        const newEmployees = [...data.employees];
        newEmployees[index] = { ...newEmployees[index], [field]: value };
        setData({ ...data, employees: newEmployees });
    };

    const addEmployee = () => {
        if (!data) return;
        const newEmp: Employee = { id: 'TT-XX', name: 'New Employee', role: 'Role', status: 'Off Duty', notes: '' };
        setData({ ...data, employees: [...data.employees, newEmp] });
    };

    const removeEmployee = (index: number) => {
         if (!data) return;
         const newEmployees = data.employees.filter((_, i) => i !== index);
         setData({ ...data, employees: newEmployees });
    }

    const saveChanges = async () => {
        if (!data) return;
        setSaving(true);
        try {
            await fetch('/api/status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            alert('Status updated successfully');
        } catch (error) {
            alert('Failed to save changes');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!data) return <div>Error loading data</div>;

    return (
        <div className="space-y-8">
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-4">Live Notice</h3>
                <input 
                    type="text" 
                    value={data.highlightedInfo}
                    onChange={(e) => setData({ ...data, highlightedInfo: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-white focus:border-cyan-500 focus:outline-none"
                    placeholder="Enter global notice..."
                />
            </div>

            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 overflow-x-auto">
                <div className="flex justify-between items-center mb-4">
                     <h3 className="text-xl font-bold text-white">Employee Status Management</h3>
                     <button onClick={addEmployee} className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-500 text-sm">Add Row</button>
                </div>
               
                <table className="w-full text-left text-sm text-slate-300">
                    <thead className="bg-slate-900 text-slate-100 uppercase font-medium">
                        <tr>
                            <th className="px-4 py-3">ID</th>
                            <th className="px-4 py-3">Name</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Notes</th>
                            <th className="px-4 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {data.employees.map((emp, index) => (
                            <tr key={index} className="hover:bg-slate-700/30">
                                <td className="px-4 py-2">
                                    <input 
                                        value={emp.id} 
                                        onChange={(e) => updateEmployee(index, 'id', e.target.value)}
                                        className="bg-transparent border border-transparent hover:border-slate-600 focus:border-cyan-500 rounded w-20 px-1"
                                    />
                                </td>
                                <td className="px-4 py-2">
                                     <input 
                                        value={emp.name} 
                                        onChange={(e) => updateEmployee(index, 'name', e.target.value)}
                                        className="bg-transparent border border-transparent hover:border-slate-600 focus:border-cyan-500 rounded w-full px-1"
                                    />
                                </td>
                                <td className="px-4 py-2">
                                    <input 
                                        value={emp.role} 
                                        onChange={(e) => updateEmployee(index, 'role', e.target.value)}
                                        className="bg-transparent border border-transparent hover:border-slate-600 focus:border-cyan-500 rounded w-full px-1"
                                    />
                                </td>
                                <td className="px-4 py-2">
                                    <select 
                                        value={emp.status} 
                                        onChange={(e) => updateEmployee(index, 'status', e.target.value as any)}
                                        className="bg-slate-900 border border-slate-600 rounded px-2 py-1 focus:border-cyan-500"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="On Scene">On Scene</option>
                                        <option value="Busy">Busy</option>
                                        <option value="Off Duty">Off Duty</option>
                                    </select>
                                </td>
                                <td className="px-4 py-2">
                                    <input 
                                        value={emp.notes} 
                                        onChange={(e) => updateEmployee(index, 'notes', e.target.value)}
                                        className="bg-transparent border border-transparent hover:border-slate-600 focus:border-cyan-500 rounded w-full px-1 text-yellow-500"
                                        placeholder="Note..."
                                    />
                                </td>
                                <td className="px-4 py-2">
                                     <button onClick={() => removeEmployee(index)} className="text-red-400 hover:text-red-300">x</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-4 flex justify-end">
                <button 
                    onClick={saveChanges} 
                    disabled={saving}
                    className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded shadow-lg disabled:opacity-50"
                >
                    {saving ? 'Saving...' : 'Publish Live Updates'}
                </button>
            </div>
             <div className="h-16"></div> 
        </div>
    );
}
