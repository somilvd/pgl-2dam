import { ImageSourcePropType } from 'react-native';

export interface Mascota {
  id: string;
  nombre: string;
  tipo: 'gato' | 'perro';
  raza: string;
  edad: string;
  descripcion: string;
  imagen: string;
}

export const MASCOTAS: Mascota[] = [
  {
    id: '1',
    nombre: 'Nala',
    tipo: 'gato',
    raza: 'Siamés',
    edad: '2 años',
    descripcion: 'Gata muy tranquila, cariñosa y acostumbrada a vivir en piso.',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp54IGsKgW8Ev-pQdiXMmonDo9GoqAyehpcZBpCVWEbCxwmAMbpctqfhVC6VV08liLJPRXzuyyOj_Sc4qSpJiTAKmH6gA2dD3WWVO5ShE6&s=10',
  },
  {
    id: '2',
    nombre: 'Luna',
    tipo: 'gato',
    raza: 'Común Europeo',
    edad: '1 año',
    descripcion: 'Juguetona, curiosa y le encanta dormir al sol.',
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp8LGYaEfc3bsdO5KmCIoyXLu_x2wQv2hBMumcegDVTN4oohwWPjp2cy5yW7uZ7v3xGR9sjd223V8HugirSMCCd_KfvTu4WcbH-lDsZbS3&s=10',
  },
];
