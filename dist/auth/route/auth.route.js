"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_controller_1 = require("../controller/auth.controller");
const express_1 = require("express");
const router = (0, express_1.Router)();
let authController = new auth_controller_1.AuthController();
router.post("/register", (request, response, next) => {
    authController.insertQuery(request, response, next);
});
router.post("/login", (request, response, next) => {
    authController.loginQuery(request, response, next);
});
exports.default = router;
//# sourceMappingURL=auth.route.js.map