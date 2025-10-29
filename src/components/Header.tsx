import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-3">
          <GraduationCap className="w-8 h-8" />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              K-Means Clustering
            </h1>
            <p className="text-blue-100 text-sm md:text-base">
              Pengelompokan Nilai Akademik Siswa Sekolah Dasar
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
