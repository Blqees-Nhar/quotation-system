import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import OrderService from '../services/OrderService';
import DataTable from '../components/DataTable';
import OrderFormModal from '../components/OrderFormModal';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    search: ''
  });
  
  const { user } = useAuth();
  
  useEffect(() => {
    fetchOrders();
  }, [filters]);
  
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await OrderService.getAll(filters);
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const columns = [
    { field: 'id', header: 'ID' },
    { field: 'company_name', header: 'Company' },
    { field: 'customer_name', header: 'Customer' },
    { field: 'service_requested', header: 'Service' },
    { field: 'status', header: 'Status' },
    { field: 'created_at', header: 'Date', type: 'date' },
    { 
      field: 'actions', 
      header: 'Actions',
      render: (row) => (
        <div className="flex space-x-2">
          <button 
            className="text-blue-500 hover:text-blue-700"
            onClick={() => handleView(row.id)}
          >
            View
          </button>
          <button 
            className="text-green-500 hover:text-green-700"
            onClick={() => handleConvertToQuotation(row.id)}
          >
            Convert to Quotation
          </button>
        </div>
      )
    }
  ];
  
  const handleConvertToQuotation = (orderId) => {
    // Navigate to create quotation page with order data
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Orders</h1>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 border rounded"
            value={filters.search}
            onChange={(e) => setFilters({...filters, search: e.target.value})}
          />
          <select
            className="px-4 py-2 border rounded"
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="converted">Converted</option>
          </select>
        </div>
      </div>
      
      <DataTable 
        columns={columns} 
        data={orders} 
        loading={loading}
      />
    </div>
  );
};

export default Orders;