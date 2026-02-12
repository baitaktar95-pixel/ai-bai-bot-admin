import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  content: string;

  @Column()
  chatId: string;

  @Column({ nullable: true })
  chatTitle: string;

  @Column({ nullable: true })
  messageId: number;

  @Column({ default: 0 })
  views: number;

  @Column({ default: 0 })
  reactions: number;

  @Column({ default: 'published' })
  status: string; // draft, scheduled, published, deleted

  @CreateDateColumn()
  publishedAt: Date;
}
