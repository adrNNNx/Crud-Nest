import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'precio_peso' })
export class PrecioRegionEntity {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ type: 'varchar' })
  region?: string;
  @Column({ type: 'integer' })
  peso: number;
  @Column({ type: 'integer' })
  total: number;
}
