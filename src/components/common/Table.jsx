import React from 'react';
import { motion } from 'framer-motion';
import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

const Table = ({ 
  columns, 
  data, 
  onRowClick,
  sortColumn,
  sortDirection,
  onSort,
  loading = false,
  emptyMessage = 'No data available',
}) => {
  const handleSort = (column) => {
    if (!column.sortable) return;
    
    if (sortColumn === column.key) {
      onSort(column.key, sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      onSort(column.key, 'asc');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff6b35]"></div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10">
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() => handleSort(column)}
                className={`px-6 py-4 text-left text-sm font-semibold text-gray-300 ${
                  column.sortable ? 'cursor-pointer hover:text-[#ff6b35] transition-colors' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  {column.label}
                  {column.sortable && sortColumn === column.key && (
                    sortDirection === 'asc' ? (
                      <ChevronUpIcon className="w-4 h-4 text-[#ff6b35]" />
                    ) : (
                      <ChevronDownIcon className="w-4 h-4 text-[#ff6b35]" />
                    )
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <motion.tr
              key={row.id || index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onRowClick && onRowClick(row)}
              className={`border-b border-white/5 ${
                onRowClick ? 'cursor-pointer hover:bg-white/5' : ''
              } transition-colors`}
            >
              {columns.map((column) => (
                <td key={column.key} className="px-6 py-4 text-sm text-white">
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

