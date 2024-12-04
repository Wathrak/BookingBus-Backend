import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TicketModule } from './ticket/ticket.module';
import { PaymentModule } from './payment/payment.module';
import { AuthModule } from './auth/auth.module';
import { BookmarkModule } from './bookmark/bookmark.module';
import { BookingModule } from './booking/booking.module';

@Module({
  imports: [UserModule, TicketModule, PaymentModule, AuthModule, BookmarkModule, BookingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
