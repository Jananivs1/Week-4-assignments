import { Payments } from "./payments"

export abstract class CanaraBank implements Payments{
    cashOnDelivery(): void {
        console.log("Abstract class Canara bank - COD")
    }
    upiPayments(): void {
        console.log("Abstract class Canara bank - UPI")
    }
    cardPayments(): void {
        console.log("Abstract class Canara bank - Card")
    }
    internetBanking(): void {
        console.log("Abstract class Canara bank - IB")
    }
    abstract recordPaymentDetails():void
}