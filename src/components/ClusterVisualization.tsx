import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Student, Centroid } from '../types';

interface ClusterVisualizationProps {
  students: Student[];
  centroids: Centroid[];
}

const clusterColors = ['#10b981', '#3b82f6', '#a855f7', '#f97316', '#ec4899'];

export default function ClusterVisualization({
  students,
  centroids,
}: ClusterVisualizationProps) {
  const option = {
    title: {
      text: 'Visualisasi Cluster Siswa',
      left: 'center',
      textStyle: {
        fontSize: 16,
        fontWeight: 'bold',
      },
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        if (params.data.isCentroid) {
          return `<strong>Centroid Cluster ${params.data.cluster + 1}</strong><br/>
                  Matematika: ${params.data.value[0].toFixed(1)}<br/>
                  Bahasa Indonesia: ${params.data.value[1].toFixed(1)}`;
        }
        return `<strong>${params.data.name}</strong><br/>
                Matematika: ${params.data.value[0]}<br/>
                Bahasa Indonesia: ${params.data.value[1]}<br/>
                Cluster: ${params.data.cluster + 1}`;
      },
    },
    legend: {
      top: 30,
      data: centroids.map((_, i) => `Cluster ${i + 1}`),
    },
    xAxis: {
      name: 'Nilai Matematika',
      nameLocation: 'middle',
      nameGap: 30,
      min: 0,
      max: 100,
    },
    yAxis: {
      name: 'Nilai Bahasa Indonesia',
      nameLocation: 'middle',
      nameGap: 40,
      min: 0,
      max: 100,
    },
    series: [
      ...centroids.map((centroid, index) => ({
        name: `Cluster ${index + 1}`,
        type: 'scatter',
        data: students
          .filter((s) => s.cluster === index)
          .map((s) => ({
            value: [s.matematika, s.bahasaIndonesia],
            name: s.nama,
            cluster: index,
            isCentroid: false,
          })),
        symbolSize: 10,
        itemStyle: {
          color: clusterColors[index % clusterColors.length],
        },
      })),
      {
        name: 'Centroid',
        type: 'scatter',
        data: centroids.map((c, i) => ({
          value: [c.matematika, c.bahasaIndonesia],
          cluster: i,
          isCentroid: true,
        })),
        symbolSize: 20,
        itemStyle: {
          color: '#ef4444',
          borderColor: '#fff',
          borderWidth: 2,
        },
        symbol: 'diamond',
        zlevel: 10,
      },
    ],
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <ReactECharts option={option} style={{ height: '400px' }} />
      <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span>Siswa</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rotate-45"></div>
          <span>Centroid</span>
        </div>
      </div>
    </div>
  );
}
