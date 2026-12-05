import express, { Router } from 'express'
import { CreateCatagory, GetCatagories } from '../Controller/Catagorycontroller.js'
import { ProductCreate, GetProducts, UpdateProduct, DeleteProduct } from '../Controller/Productcontroller.js'
import { login, register } from '../Controller/AuthController.js'
import { CreateOrder, GetAllOrdersAdmin, GetOrderById, GetOrderDetailsAdmin, GetOrders, UpdateOrderStatus } from "../Controller/Ordercontroller.js";
import { verifyToken } from "../Middleware/AuthMiddleware.js";
import { verifyAdmin } from '../Middleware/verifyAdmin.js';
import { CreateRazorpayOrder, VerifyRazorpayPayment } from '../Controller/PaymentController.js';


export const Routes = Router()
// Catagory
Routes.post("/CreateCatagory", CreateCatagory)
Routes.get("/Catagories", GetCatagories);

// Prouduct
Routes.post("/CreateProduct", ProductCreate)
Routes.get("/Products", GetProducts);
Routes.patch("/UpdateProduct/:id", UpdateProduct);
Routes.delete("/DeleteProduct/:id", DeleteProduct);

Routes.patch("/test", (req, res) => {
    res.json({
        status: true,
        message: "PATCH is working"
    });
});
//auth
Routes.post("/Register", register)
Routes.post("/Login", login)

// Order
Routes.post("/CreateOrder", verifyToken, CreateOrder);
Routes.get("/Orders", verifyToken, GetOrders);
Routes.get("/Orders/:id", verifyToken, GetOrderById);
Routes.get("/Admin/Orders/:id",verifyToken,verifyAdmin,GetOrderDetailsAdmin);
Routes.get("/Admin/Orders",verifyToken,verifyAdmin,GetAllOrdersAdmin);
Routes.patch("/Admin/Orders/:id/status",verifyToken,verifyAdmin,UpdateOrderStatus);


Routes.post("/CreateOrder", verifyToken, CreateOrder);
Routes.get("/Orders", verifyToken, GetOrders);
Routes.get("/Orders/:id", verifyToken, GetOrderById);

// payment
Routes.post("/CreateRazorpayOrder",verifyToken,CreateRazorpayOrder);
Routes.post("/VerifyRazorpayPayment",verifyToken,VerifyRazorpayPayment);
