export interface Student {
  id: string;
  nama: string;
  matematika: number;
  bahasaIndonesia: number;
  ipa: number;
  ips: number;
  cluster?: number;
}

export interface Centroid {
  matematika: number;
  bahasaIndonesia: number;
  ipa: number;
  ips: number;
}

export interface ClusterResult {
  students: Student[];
  centroids: Centroid[];
  iterations: number;
}
