import { faker } from '@faker-js/faker/locale/id_ID';
import { Student } from '../types';

export function generateSampleStudents(count: number = 30): Student[] {
  const students: Student[] = [];

  for (let i = 0; i < count; i++) {
    const performanceType = Math.random();
    
    let matematika, bahasaIndonesia, ipa, ips;

    if (performanceType < 0.3) {
      matematika = Math.floor(Math.random() * 20) + 80;
      bahasaIndonesia = Math.floor(Math.random() * 20) + 80;
      ipa = Math.floor(Math.random() * 20) + 80;
      ips = Math.floor(Math.random() * 20) + 80;
    } else if (performanceType < 0.7) {
      matematika = Math.floor(Math.random() * 20) + 60;
      bahasaIndonesia = Math.floor(Math.random() * 20) + 60;
      ipa = Math.floor(Math.random() * 20) + 60;
      ips = Math.floor(Math.random() * 20) + 60;
    } else {
      matematika = Math.floor(Math.random() * 30) + 40;
      bahasaIndonesia = Math.floor(Math.random() * 30) + 40;
      ipa = Math.floor(Math.random() * 30) + 40;
      ips = Math.floor(Math.random() * 30) + 40;
    }

    students.push({
      id: `student-${i + 1}`,
      nama: faker.person.fullName(),
      matematika,
      bahasaIndonesia,
      ipa,
      ips,
    });
  }

  return students;
}
