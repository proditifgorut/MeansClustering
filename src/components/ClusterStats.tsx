import React from 'react';
import { Student, Centroid } from '../types';
import { BarChart3, TrendingUp } from 'lucide-react';

interface ClusterStatsProps {
  students: Student[];
  centroids: Centroid[];
  iterations: number;
}

const clusterColors = [
  'border-green-500 bg-green-50',
  'border-blue-500 bg-blue-50',
  'border-purple-500 bg-purple-50',
  'border-orange-500 bg-orange-50',
  'border-pink-500 bg-pink-50',
];

const clusterNames = [
  'Prestasi Tinggi',
  'Prestasi Sedang',
  'Perlu Bimbingan',
  'Kelompok D',
  'Kelompok E',
];

export default function ClusterStats({
  students,
  centroids,
  iterations,
}: ClusterStatsProps) {
  const clusterData = centroids.map((centroid, index) => {
    const clusterStudents = students.filter((s) => s.cluster === index);
    const count = clusterStudents.length;

    const avgScores = {
      matematika: count > 0
        ? clusterStudents.reduce((sum, s) => sum + s.matematika, 0) / count
        : 0,
      bahasaIndonesia: count > 0
        ? clusterStudents.reduce((sum, s) => sum + s.bahasaIndonesia, 0) / count
        : 0,
      ipa: count > 0
        ? clusterStudents.reduce((sum, s) => sum + s.ipa, 0) / count
        : 0,
      ips: count > 0
        ? clusterStudents.reduce((sum, s) => sum + s.ips, 0) / count
        : 0,
    };

    const overallAvg =
      (avgScores.matematika +
        avgScores.bahasaIndonesia +
        avgScores.ipa +
        avgScores.ips) /
      4;

    return {
      index,
      count,
      avgScores,
      overallAvg,
      centroid,
    };
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">
            Statistik Clustering
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-gray-600 mb-1">Total Siswa</p>
            <p className="text-2xl font-bold text-blue-600">
              {students.length}
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <p className="text-sm text-gray-600 mb-1">Jumlah Cluster</p>
            <p className="text-2xl font-bold text-green-600">
              {centroids.length}
            </p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <p className="text-sm text-gray-600 mb-1">Iterasi</p>
            <p className="text-2xl font-bold text-purple-600">{iterations}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {clusterData.map((cluster) => (
          <div
            key={cluster.index}
            className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
              clusterColors[cluster.index % clusterColors.length]
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-800">
                {clusterNames[cluster.index] || `Cluster ${cluster.index + 1}`}
              </h4>
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                {cluster.count} siswa
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Matematika</p>
                <p className="text-lg font-bold text-gray-900">
                  {cluster.avgScores.matematika.toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">B. Indonesia</p>
                <p className="text-lg font-bold text-gray-900">
                  {cluster.avgScores.bahasaIndonesia.toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">IPA</p>
                <p className="text-lg font-bold text-gray-900">
                  {cluster.avgScores.ipa.toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">IPS</p>
                <p className="text-lg font-bold text-gray-900">
                  {cluster.avgScores.ips.toFixed(1)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">Rata-rata</p>
                  <p className="text-lg font-bold text-blue-600">
                    {cluster.overallAvg.toFixed(1)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
