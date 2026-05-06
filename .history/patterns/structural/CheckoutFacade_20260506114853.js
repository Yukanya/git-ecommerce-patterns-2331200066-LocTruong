import { InventoryService } from "../../services/InventoryService.js";
import { PaymentService } from "../../services/PaymentService.js";
import { ShippingService } from "../../services/ShippingService.js";

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        // TODO: Implement the Facade method.
        // This method should orchestrate the calls to the subsystem services
        // in the correct order to simplify the checkout process.
        // 1. Check if all products are in stock using `inventoryService.checkStock()`.
        // 2. If they are, process the payment using `paymentService.processPayment()`.
        // 3. If payment is successful, arrange shipping using `shippingService.arrangeShipping()`.
        // 4. Log the result of each step. If a step fails, log it and stop.
        console.log("Starting checkout process...");
        const inStock = this.inventoryService.checkStock(
            orderDetails.productIds,
        );
        if (!inStock) {
            console.log(
                "One or more products are out of stock. Cannot proceed with checkout.",
            );
            return;
        }
        console.log("All products are in stock. Proceeding to payment...");
        const paymentSuccess = this.paymentService.processPayment(
            orderDetails.userId,
            orderDetails.productIds,
        );
        if (!paymentSuccess) {
            console.log("Payment failed. Cannot proceed with checkout.");
            return;
        }
        console.log("Payment successful. Arranging shipping...");
        const shippingSuccess = this.shippingService.arrangeShipping(
            orderDetails.userId,
            orderDetails.productIds,
            orderDetails.shippingInfo,
        );
        if (!shippingSuccess) {
            console.log("Shipping arrangement failed. Please contact support.");
            return;
        }
        console.log("Checkout process completed successfully!");
    }
}

export { CheckoutFacade };
