import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { Plan } from './entities/plan.entity';
import { Subscription } from './entities/subscription.entity';
import { PlanFeature } from './entities/plan-feature.entity';
import { Transaction } from './entities/transaction.entity';
import { Invoice } from './entities/invoice.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Plan, Subscription, PlanFeature, Transaction, Invoice])],
  controllers: [PaymentController],
  providers: [PaymentService],
  exports: [PaymentService],
})
export class PaymentModule {}
