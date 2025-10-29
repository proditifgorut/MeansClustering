import React from 'react';
import { Trash2, Users } from 'lucide-react';
import { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  onDeleteStudent: (id: string) => void;
  showClusters?: boolean;
}

const clusterColors = [
  'bg-green-100 text-green-800',
  'bg-blue-100 text-blue-800',
  'bg-purple-100 text-purple-800',
  'bg-orange-100 text-orange-800',
  'bg-pink-100 text-pink-800',
];

const clusterNames = [
  'Prestasi Tinggi',
  'Prestasi Sedang',
  'Perlu Bimbingan',
  'Kelompok D',
  'Kelompok E',
];

export default function StudentTable({
  students,
  onDeleteStudent,
  showClusters = false,
}: StudentTableProps) {
  if (students.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center border border-gray-200">
        <Users className="w-16 h-16 mx-auto text-gray-300 mb-3" />
        <p className="text-gray-500">
          Belum ada data siswa. Tambahkan data siswa terlebih dahulu.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                No
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Nama Siswa
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Matematika
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                B. Indonesia
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                IPA
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                IPS
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Rata-rata
              </th>
              {showClusters && (
                <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Kelompok
                </th>
              )}
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.map((student, index) => {
              const average = (
                (student.matematika +
                  student.bahasaIndonesia +
                  student.ipa +
                  student.ips) /
                4
              ).toFixed(1);

              return (
                <tr
                  key={student.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-gray-900">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {student.nama}
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-900">
                    {student.matematika}
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-900">
                    {student.bahasaIndonesia}
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-900">
                    {student.ipa}
                  </td>
                  <td className="px-4 py-3 text-sm text-center text-gray-900">
                    {student.ips}
                  </td>
                  <td className="px-4 py-3 text-sm text-center font-semibold text-gray-900">
                    {average}
                  </td>
                  {showClusters && student.cluster !== undefined && (
                    <td className="px-4 py-3 text-sm text-center">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          clusterColors[student.cluster % clusterColors.length]
                        }`}
                      >
                        {clusterNames[student.cluster] || `Cluster ${student.cluster + 1}`}
                      </span>
                    </td>
                  )}
                  <td className="px-4 py-3 text-sm text-center">
                    <button
                      onClick={() => onDeleteStudent(student.id)}
                      className="text-red-600 hover:text-red-800 transition-colors"
                      title="Hapus siswa"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
