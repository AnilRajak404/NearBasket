import React from 'react';
import { Button } from './ui/button';

export const PaginationFooter = ({ currentPage, totalItems, itemsPerPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems);

  if (totalItems === 0) return null;

  return (
    <div className="flex flex-col md:flex-row justify-between items-center py-4 text-sm text-gray-500 px-4">
      <div>
        Showing {startIndex} to {endIndex} of {totalItems} entries
      </div>
      <div className="flex items-center gap-2 mt-4 md:mt-0">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => onPageChange(currentPage - 1)} 
          disabled={currentPage <= 1}
        >
          Previous
        </Button>
        <div className="px-4 py-1.5 bg-pink-50 text-pink-600 font-semibold rounded-md border border-pink-100">
          {currentPage}
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => onPageChange(currentPage + 1)} 
          disabled={currentPage >= totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export const PaginationSelect = ({ itemsPerPage, onItemsPerPageChange }) => {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <span>Show</span>
      <select 
        value={itemsPerPage} 
        onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
        className="border border-gray-300 rounded-md px-2 py-1.5 bg-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500"
      >
        <option value={10}>10</option>
        <option value={25}>25</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
      </select>
      <span>entries</span>
    </div>
  );
};
