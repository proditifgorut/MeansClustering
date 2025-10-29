import { Student, Centroid, ClusterResult } from '../types';

export function euclideanDistance(
  student: Student,
  centroid: Centroid
): number {
  const matematikaDiff = student.matematika - centroid.matematika;
  const bahasaIndonesiaDiff = student.bahasaIndonesia - centroid.bahasaIndonesia;
  const ipaDiff = student.ipa - centroid.ipa;
  const ipsDiff = student.ips - centroid.ips;

  return Math.sqrt(
    matematikaDiff ** 2 +
    bahasaIndonesiaDiff ** 2 +
    ipaDiff ** 2 +
    ipsDiff ** 2
  );
}

export function initializeCentroids(
  students: Student[],
  k: number
): Centroid[] {
  const shuffled = [...students].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, k).map(s => ({
    matematika: s.matematika,
    bahasaIndonesia: s.bahasaIndonesia,
    ipa: s.ipa,
    ips: s.ips,
  }));
}

export function assignClusters(
  students: Student[],
  centroids: Centroid[]
): Student[] {
  return students.map(student => {
    let minDistance = Infinity;
    let assignedCluster = 0;

    centroids.forEach((centroid, index) => {
      const distance = euclideanDistance(student, centroid);
      if (distance < minDistance) {
        minDistance = distance;
        assignedCluster = index;
      }
    });

    return { ...student, cluster: assignedCluster };
  });
}

export function updateCentroids(
  students: Student[],
  k: number
): Centroid[] {
  const newCentroids: Centroid[] = [];

  for (let i = 0; i < k; i++) {
    const clusterStudents = students.filter(s => s.cluster === i);

    if (clusterStudents.length === 0) {
      newCentroids.push({
        matematika: 0,
        bahasaIndonesia: 0,
        ipa: 0,
        ips: 0,
      });
      continue;
    }

    const sum = clusterStudents.reduce(
      (acc, s) => ({
        matematika: acc.matematika + s.matematika,
        bahasaIndonesia: acc.bahasaIndonesia + s.bahasaIndonesia,
        ipa: acc.ipa + s.ipa,
        ips: acc.ips + s.ips,
      }),
      { matematika: 0, bahasaIndonesia: 0, ipa: 0, ips: 0 }
    );

    newCentroids.push({
      matematika: sum.matematika / clusterStudents.length,
      bahasaIndonesia: sum.bahasaIndonesia / clusterStudents.length,
      ipa: sum.ipa / clusterStudents.length,
      ips: sum.ips / clusterStudents.length,
    });
  }

  return newCentroids;
}

export function centroidsEqual(c1: Centroid[], c2: Centroid[]): boolean {
  if (c1.length !== c2.length) return false;

  return c1.every((centroid, i) => {
    const other = c2[i];
    return (
      Math.abs(centroid.matematika - other.matematika) < 0.0001 &&
      Math.abs(centroid.bahasaIndonesia - other.bahasaIndonesia) < 0.0001 &&
      Math.abs(centroid.ipa - other.ipa) < 0.0001 &&
      Math.abs(centroid.ips - other.ips) < 0.0001
    );
  });
}

export function performKMeans(
  students: Student[],
  k: number,
  maxIterations: number = 100
): ClusterResult {
  let centroids = initializeCentroids(students, k);
  let clusteredStudents = assignClusters(students, centroids);
  let iterations = 0;

  for (let i = 0; i < maxIterations; i++) {
    iterations++;
    const newCentroids = updateCentroids(clusteredStudents, k);

    if (centroidsEqual(centroids, newCentroids)) {
      break;
    }

    centroids = newCentroids;
    clusteredStudents = assignClusters(clusteredStudents, centroids);
  }

  return {
    students: clusteredStudents,
    centroids,
    iterations,
  };
}
