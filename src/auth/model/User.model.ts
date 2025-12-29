import { DataTypes } from "sequelize";
import { Column, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'users', timestamps: true })
export class UserModel extends Model {
    @Column({ type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true })
    declare id: number;

    @Column({ type: DataTypes.STRING, allowNull: false })
    declare username: string;

    @Column({
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
    })
    declare email: string;

    @Column({ type: DataTypes.STRING, allowNull: false })
    declare password: string;

    @Column({ type: DataTypes.BOOLEAN, defaultValue: false })
    declare isVerified: boolean;

    @Column({ type: DataTypes.STRING, allowNull: true, defaultValue: null })
    declare otp: string | null;

    @Column({ type: DataTypes.DATE, allowNull: true, })
    declare otpExpiresAt: Date | null;

    @Column({ type: DataTypes.STRING, allowNull: true })
    declare refreshToken: string | null;
}
