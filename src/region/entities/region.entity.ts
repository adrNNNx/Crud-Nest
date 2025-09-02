import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'region' })
export class RegionEntity {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ type: 'varchar' })
  nombre: string;
  @Column({ type: 'integer' })
  precio: number;
}
