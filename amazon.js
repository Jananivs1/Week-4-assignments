import { CanaraBank } from "./canaraBank.js";
class Amazon extends CanaraBank {
    recordPaymentDetails() {
        console.log("Amazon class: Payment method recorded");
    }
}
const obj = new Amazon();
obj.cashOnDelivery();
obj.upiPayments();
obj.cardPayments();
obj.internetBanking();
obj.recordPaymentDetails();
