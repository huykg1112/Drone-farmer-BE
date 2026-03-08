import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,
} from 'typeorm';
import { Booking } from './booking.entity';

@Entity('booking_pricing')
export class BookingPricing {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'booking_id' })
  bookingId: string;

  @ManyToOne(() => Booking, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;

  @Column({ name: 'price_per_hectare', type: 'numeric' })
  pricePerHectare: number;

  @Column({ name: 'total_price', type: 'numeric' })
  totalPrice: number;
}
