import { MySqlConnection } from "./mySqlConnection.js";
class PlaywrightConnection extends MySqlConnection {
    executeQuery() {
        console.log("Abstract method is implemented from MySqlConnection");
    }
    // connect(): void {
    //     console.log("Playwright connection class-Network connected")
    // }
    disconnect() {
        console.log("Playwright connection class-Network disconnected");
    }
    executeUpdate() {
        console.log("Playwright connection class-Execute update");
    }
}
const obj = new PlaywrightConnection();
obj.connect();
obj.disconnect();
obj.executeUpdate();
obj.executeQuery();
