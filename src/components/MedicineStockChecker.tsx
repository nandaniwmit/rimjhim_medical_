import React, { useState, useMemo } from 'react';
import { Search, Filter, AlertCircle, CheckCircle2, XCircle, Calendar, ShieldCheck, RefreshCw } from 'lucide-react';
import { MedicineStockItem } from '../types';
import medicineData from '../medicineStock.json';

// Cast imported JSON to the type
const medicineStock: MedicineStockItem[] = medicineData as MedicineStockItem[];

export default function MedicineStockChecker() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // List of unique categories for filters
  const categories = useMemo(() => {
    const cats = new Set(medicineStock.map((item) => item.category));
    return ['All', ...Array.from(cats)];
  }, []);

  // Filter medicines based on search, category, and status
  const filteredMedicines = useMemo(() => {
    return medicineStock.filter((med) => {
      const matchesSearch =
        med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        med.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || med.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchQuery, selectedCategory, selectedStatus]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 md:p-8 shadow-sm" id="stock-checker-section">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 editorial-heading">
          <ShieldCheck className="w-5 h-5 text-medical-green" />
          Real-Time Inventory Stock Checker
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Check medicine availability, brand names, and MRP before visiting our Gaya store.
        </p>
      </div>

      {/* Filters Box */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Search */}
        <div className="relative md:col-span-2">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors"
            placeholder="Search by Medicine Name or Brand (e.g. Paracetamol, Cipla)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Filter className="w-4 h-4" />
          </div>
          <select
            className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors appearance-none cursor-pointer"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.filter(c => c !== 'All').map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Filter className="w-4 h-4" />
          </div>
          <select
            className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-medical-green/20 focus:border-medical-green transition-colors appearance-none cursor-pointer"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Limited Stock">Limited Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
          Showing {filteredMedicines.length} of {medicineStock.length} items
        </span>
        {(searchQuery || selectedCategory !== 'All' || selectedStatus !== 'All') && (
          <button
            onClick={resetFilters}
            className="text-xs font-semibold text-medical-green hover:text-medical-green-dark flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            Reset all filters
          </button>
        )}
      </div>

      {/* Grid of Medicines */}
      {filteredMedicines.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMedicines.map((item) => (
            <div
              key={item.id}
              className="group p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 hover:bg-white dark:hover:bg-slate-900 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-start gap-2 mb-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {item.category}
                  </span>
                  {item.status === 'Available' && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-medical-green-light dark:bg-medical-green/10 text-medical-green flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Available
                    </span>
                  )}
                  {item.status === 'Limited Stock' && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> Limited
                    </span>
                  )}
                  {item.status === 'Out of Stock' && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> Out of Stock
                    </span>
                  )}
                </div>

                {/* Name & Brand */}
                <h4 className="font-bold text-slate-800 dark:text-slate-100 text-base group-hover:text-medical-green transition-colors">
                  {item.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Brand: <span className="font-medium text-slate-700 dark:text-slate-300">{item.brand}</span>
                </p>
              </div>

              {/* Pricing & Expiry */}
              <div className="mt-4 pt-3 border-t border-slate-100/80 dark:border-slate-800/80 flex justify-between items-center text-xs">
                <div>
                  <p className="text-slate-400">MRP (Inclusive of Taxes)</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-0.5">
                    ₹{item.mrp.toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 flex items-center justify-end gap-1">
                    <Calendar className="w-3 h-3" /> Expiry
                  </p>
                  <p className="font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {new Date(item.expiry).toLocaleDateString('en-IN', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-slate-50 dark:bg-slate-950 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            No medicines match your search criteria.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Try adjusting your spelling or selecting a different category.
          </p>
          <button
            onClick={resetFilters}
            className="mt-4 px-4 py-2 bg-medical-green hover:bg-medical-green-dark text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Note */}
      <div className="mt-6 bg-medical-green-light dark:bg-medical-green/5 p-3.5 rounded-xl border border-medical-green/10 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-medical-green shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-medical-green">Please Note:</span> Medicine stock is updated every 6 hours. While we make every effort to display accurate stock levels, availability can change. For urgent prescriptions, please place an order via <strong className="text-medical-green">WhatsApp order form</strong> below or call us directly.
        </div>
      </div>
    </div>
  );
}
