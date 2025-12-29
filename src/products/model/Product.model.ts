import { DataTypes } from "sequelize";
import { Column, Model, Table } from "sequelize-typescript";


@Table({ tableName: 'products', timestamps: true })

export class ProductModel extends Model {
    @Column({ type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true })
    declare id: number
    @Column({ type: DataTypes.STRING, allowNull: false })
    declare name: string
    @Column({ type: DataTypes.INTEGER, allowNull: false })
    declare price: number
}
