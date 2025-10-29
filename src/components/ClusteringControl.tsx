import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface ClusteringControlProps {
  onRunClustering: (k: number) => void;
  onReset: () => void;
  disabled: boolean;
  hasResults: boolean;
}

export default function ClusteringControl({
  onRunClustering,
  onReset,
  disabled,
  hasResults,
}: ClusteringControlProps) {
  const [k, setK] = useState(3);

  const handleRun = () => {
    onRunClustering(k);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Pengaturan Clustering
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jumlah Kelompok (K)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="2"
              max="5"
              value={k}
              onChange={(e) => setK(parseInt(e.target.value))}
              className="flex-1"
              disabled={disabled}
            />
            <span className="text-2xl font-bold text-blue-600 w-12 text-center">
              {k}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Pilih jumlah kelompok untuk pengelompokan (2-5)
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={handleRun}
            disabled={disabled}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors font-medium shadow-md"
          >
            <Play className="w-5 h-5" />
            Jalankan K-Means
          </button>

          {hasResults && (
            <button
              onClick={onReset}
              className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
              title="Reset hasil clustering"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
