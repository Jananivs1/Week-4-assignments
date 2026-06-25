import { DatabaseConnection } from "./databaseConnection";

export abstract class MySqlConnection implements DatabaseConnection{
    connect(): void {
         console.log("Mysql abstract class-Network connected")
    }
    disconnect(): void {
         console.log("Mysql abstract class-Network disconnected")
    }
    executeUpdate(): void {
         console.log("Mysql abstract class-Execute update")
    }
    abstract executeQuery():void

}