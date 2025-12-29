import { BadGatewayException, BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuthDto, MyResponse } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { InjectModel } from '@nestjs/sequelize';
import { UserModel } from './model/User.model';
import bcrypt from 'node_modules/bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { generateOTP, otpExpireTime } from './utils/otp';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(UserModel) private readonly userModel: typeof UserModel,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService
  ) { }
  async register(newUser: CreateAuthDto): Promise<MyResponse> {
    const findUser = await this.userModel.findOne({ where: { email: newUser.email } })
    let otp = generateOTP();
    let otpExpiresAt = otpExpireTime();
    if (findUser) throw new BadGatewayException('User already exists')
    newUser.password = await bcrypt.hash(newUser.password, 10)
    let user = await this.userModel.create({ ...newUser, otp, otpExpiresAt });
    await this.mailService.sendOtp(user.email, otp)
    return { message: 'User successfully registered !', status: 201 }
  }

  async verifyEmail(email, otp) {
    let user = await this.userModel.findOne({ where: { email } });
    let currentTime = Date.now();
    if (!user) throw new NotFoundException('User not found !');
    if (Number(user.otpExpiresAt) < currentTime) {
      await this.userModel.update({ otp: null, otpExpiretAt: null }, { where: { email } });
      throw new BadRequestException('OTP expired')
    }
    if (otp != user.otp) throw new BadRequestException('Invalid otp !')
    user.otp = null;
    user.isVerified = true;
    await user.save();
    return { message: 'Verify account succcessfully', status: 200 }
  }

  async otpRend(email: string) {
    let user = await this.userModel.findOne({ where: { email } });
    if (!user) throw new NotFoundException('User not found !');
    let otp = generateOTP();
    let otpExpiresAt = otpExpireTime();
    user.otp = otp;
    user.isVerified = false;
    user.otpExpiresAt = otpExpiresAt;
    await user.save();
    await this.mailService.sendOtp(email, otp);
    return { message: 'Resend otp successfully', status: 200 };
  }

  async loginUser(email, password) {
    let user = await this.userModel.findOne({ where: { email } });
    if (!user) throw new NotFoundException('User not found !');
    let passwordCheck = await bcrypt.compare(password, user.password)
    if (!passwordCheck) throw new NotFoundException('User not found !');
    if (user.isVerified === false) throw new ForbiddenException('Login qilishdan avval accountni tastiqlang');

    const accessToken = this.jwtService.sign(
      { id: user.id },
      { secret: process.env.JWT_ACCESS_SECRET, expiresIn: '15m' },
    );

    const refreshToken = this.jwtService.sign(
      { id: user.id },
      { secret: process.env.JWT_REFRESH_SECRET, expiresIn: '7d' },
    );

    user.refreshToken = refreshToken;
    await user.save();

    return { accessToken, refreshToken };
  }

  async refreshToken(token: string) {
    try {
      const payload = this.jwtService.verify(token, { secret: process.env.JWT_REFRESH_SECRET });

      const user = await this.userModel.findOne({ where: { id: payload.id } });
      if (!user || user.refreshToken !== token) throw new Error('Invalid refresh token');

      const newAccessToken = this.jwtService.sign(
        { id: user.id },
        { secret: process.env.JWT_ACCESS_SECRET, expiresIn: '15m' },
      );

      const newRefreshToken = this.jwtService.sign(
        { id: user.id },
        { secret: process.env.JWT_REFRESH_SECRET, expiresIn: '7d' },
      );

      user.refreshToken = newRefreshToken;
      await user.save();

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (err) {
      throw new Error('Invalid or expired refresh token');
    }
  }
}
