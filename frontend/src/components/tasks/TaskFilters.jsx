import React from 'react';
import { Filter } from 'lucide-react';

const TaskFilters = ({ filters, onFiltersChange }) => {
  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'IN_PROGRESS', label: 'In Progress' },
    { value: 'COMPLETED', label: 'Completed' },
    { value: 'CANCELLED', label: 'Cancelled' },
  ];



  const sortOptions = [
    { value: 'createdAt', label: 'Date Created' },
    { value: 'title', label: 'Title' },
  ];

  return (
    <div className="card p-4 mb-6">
      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          <Filter className="h-5 w-5 text-gray-400 mr-2" />
          <span className="text-sm font-medium text-gray-700">Filters:</span>
        </div>
        
        <select
          value={filters.status || ''}
          onChange={(e) => onFiltersChange({ status: e.target.value || undefined })}
          className="input py-1 px-2 text-sm"
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>



        <select
          value={filters.sortBy || 'createdAt'}
          onChange={(e) => onFiltersChange({ sortBy: e.target.value })}
          className="input py-1 px-2 text-sm"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              Sort by {option.label}
            </option>
          ))}
        </select>

        <select
          value={filters.order || 'desc'}
          onChange={(e) => onFiltersChange({ order: e.target.value })}
          className="input py-1 px-2 text-sm"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>
    </div>
  );
};

export default TaskFilters;
