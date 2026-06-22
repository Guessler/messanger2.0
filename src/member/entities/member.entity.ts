import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Room } from '../../room/entities/room.entity';
import { User } from '../../user/entities/user.entity';

@Entity()
export class Member {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  roomId: string;

  @Column()
  role: string;

  @Column()
  lastReadAt: Date;

  @ManyToOne(() => User, (user) => user.members)
  user: User;

  @ManyToOne(() => Room, (room) => room.members)
  room: Room;
}
