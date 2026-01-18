import type { APIRoute } from 'astro';
import { getStore } from '@netlify/blobs';

export const prerender = false;

const DEFAULT_DATA = {
  employees: [
    { id: 'TT-01', name: 'John Marker', role: 'Owner', status: 'Active', notes: '' },
    { id: 'TT-02', name: 'Jack Moore', role: 'Co-Owner', status: 'Off Duty', notes: '' },
    { id: 'TT-03', name: 'James Miller', role: 'HR', status: 'Off Duty', notes: '' },
    { id: 'TT-10', name: 'M. Lopez', role: 'Tow Director', status: 'Active', notes: 'Tow Operator of the Week' },
    { id: 'TT-15', name: 'H. Lopez', role: 'Mechanic Supervisor', status: 'Off Duty', notes: '' },
    { id: 'TT-28', name: 'M. Hiuff', role: 'Mechanic', status: 'Off Duty', notes: '' },
    { id: 'TR-32', name: 'X. Sullivan', role: 'Trainee', status: 'Off Duty', notes: '' }
  ],
  highlightedInfo: 'Welcome to Turbo Tune!',
  logs: []
};

export const GET: APIRoute = async ({ request }) => {
  try {
    const blobStore = getStore('turbotune');
    let data = await blobStore.get('status', { type: 'json' });

    if (!data) {
      data = DEFAULT_DATA;
      await blobStore.setJSON('status', data);
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error fetching status:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch status' }), { status: 500 });
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const blobStore = getStore('turbotune');
    
    // In a real app, validation should be here.
    // We expect the body to contain the full data object or partial updates.
    // For simplicity, we'll merge or replace.
    
    let currentData: any = await blobStore.get('status', { type: 'json' });
    if (!currentData) currentData = DEFAULT_DATA;

    const newData = { ...currentData, ...body };
    
    await blobStore.setJSON('status', newData);

    return new Response(JSON.stringify({ success: true, data: newData }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error updating status:', error);
    return new Response(JSON.stringify({ error: 'Failed to update status' }), { status: 500 });
  }
};
