export class MySqlConnection {
    connect() {
        console.log("Mysql abstract class-Network connected");
    }
    disconnect() {
        console.log("Mysql abstract class-Network disconnected");
    }
    executeUpdate() {
        console.log("Mysql abstract class-Execute update");
    }
}
