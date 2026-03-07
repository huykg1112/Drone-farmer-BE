import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Plan } from './entities/plan.entity';
import { Subscription } from './entities/subscription.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Plan) private planRepo: Repository<Plan>,
    @InjectRepository(Subscription) private subRepo: Repository<Subscription>,
    private eventEmitter: EventEmitter2,
  ) {}

  async getPlans(): Promise<Plan[]> {
    return this.planRepo.find();
  }

  async subscribe(ownerId: string, planId: string): Promise<Subscription> {
    const plan = await this.planRepo.findOne({ where: { id: planId } });
    if (!plan) throw new NotFoundException('Không tìm thấy gói dịch vụ');

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1);

    const sub = await this.subRepo.save({ ownerId, planId, startDate, endDate });
    this.eventEmitter.emit('payment.subscription.activated', { subscriptionId: sub.id, ownerId });
    return sub;
  }

  async getActiveSubscription(ownerId: string): Promise<Subscription | null> {
    return this.subRepo.findOne({
      where: { ownerId },
      relations: ['plan'],
      order: { endDate: 'DESC' } as any,
    });
  }
}
