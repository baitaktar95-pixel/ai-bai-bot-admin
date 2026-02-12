import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('subscribers')
export class Subscriber {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  userId: number;

  @Column({ nullable: true })
  username: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  languageCode: string;

  @Column({ default: 'active' })
  status: string; // active, blocked, banned

  @Column({ default: false })
  isVip: boolean;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ default: 0 })
  messageCount: number;

  @CreateDateColumn()
  firstSeen: Date;

  @UpdateDateColumn()
  lastActive: Date;
}
