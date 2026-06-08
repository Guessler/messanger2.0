import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { Room } from 'src/room/entities/room.entity';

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
