import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Download } from 'lucide-react';
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import ClusteringControl from './components/ClusteringControl';
import ClusterVisualization from './components/ClusterVisualization';
import ClusterStats from './components/ClusterStats';
import { Student } from './types';
import { performKMeans } from './utils/kmeans';
import { generateSampleStudents } from './utils/sampleData';

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [clusterResult, setClusterResult] = useState<{
    students: Student[];
    centroids: any[];
    iterations: number;
  } | null>(null);

  const handleAddStudent = (student: Student) => {
    setStudents((prev) => [...prev, student]);
    setClusterResult(null);
  };

  const handleDeleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setClusterResult(null);
  };

  const handleGenerateSample = () => {
    const sampleData = generateSampleStudents(30);
    setStudents(sampleData);
    setClusterResult(null);
  };

  const handleRunClustering = (k: number) => {
    if (students.length === 0) return;
    const result = performKMeans(students, k);
    setClusterResult(result);
  };

  const handleReset = () => {
    setClusterResult(null);
  };

  const handleExport = () => {
    const dataToExport = clusterResult ? clusterResult.students : students;
    const csv = [
      ['No', 'Nama', 'Matematika', 'Bahasa Indonesia', 'IPA', 'IPS', 'Rata-rata', 'Cluster'].join(','),
      ...dataToExport.map((s, i) => {
        const avg = ((s.matematika + s.bahasaIndonesia + s.ipa + s.ips) / 4).toFixed(1);
        return [
          i + 1,
          s.nama,
          s.matematika,
          s.bahasaIndonesia,
          s.ipa,
          s.ips,
          avg,
          s.cluster !== undefined ? s.cluster + 1 : '-',
        ].join(',');
      }),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `data-siswa-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex gap-3">
              <button
                onClick={handleGenerateSample}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-md text-sm font-medium"
              >
                <Database className="w-4 h-4" />
                Generate Data Sample
              </button>
              {(students.length > 0 || clusterResult) && (
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors shadow-md text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              )}
            </div>

            <StudentForm onAddStudent={handleAddStudent} />

            <StudentTable
              students={clusterResult ? clusterResult.students : students}
              onDeleteStudent={handleDeleteStudent}
              showClusters={!!clusterResult}
            />
          </div>

          <div className="space-y-6">
            <ClusteringControl
              onRunClustering={handleRunClustering}
              onReset={handleReset}
              disabled={students.length === 0}
              hasResults={!!clusterResult}
            />

            <AnimatePresence>
              {clusterResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-green-50 border border-green-200 rounded-lg p-4"
                >
                  <p className="text-sm text-green-800 font-medium">
                    ✓ Clustering berhasil!
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Konvergen dalam {clusterResult.iterations} iterasi
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {clusterResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <ClusterVisualization
                students={clusterResult.students}
                centroids={clusterResult.centroids}
              />

              <ClusterStats
                students={clusterResult.students}
                centroids={clusterResult.centroids}
                iterations={clusterResult.iterations}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
