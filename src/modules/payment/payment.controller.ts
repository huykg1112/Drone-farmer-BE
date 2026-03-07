import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentService } from './payment.service';
import { JwtAuthGuard } from '../../shared/guards/jwt-auth.guard';
import { CurrentUser } from '../../shared/decorators/current-user.decorator';

@ApiTags('Payments')
@Controller({ path: 'payments', version: '1' })
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Get('plans')
  @ApiOperation({ summary: 'Danh sách gói dịch vụ' })
  getPlans() {
    return this.paymentService.getPlans();
  }

  @Post('subscribe')
  @ApiOperation({ summary: 'Đăng ký gói dịch vụ' })
  async subscribe(@CurrentUser('id') userId: string, @Body() body: { planId: string }) {
    return this.paymentService.subscribe(userId, body.planId);
  }

  @Get('subscription')
  @ApiOperation({ summary: 'Xem subscription hiện tại của tôi' })
  getMySubscription(@CurrentUser('id') userId: string) {
    return this.paymentService.getActiveSubscription(userId);
  }
}
