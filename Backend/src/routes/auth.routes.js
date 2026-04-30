const express = require('express'); 
const {body} = require('express-validator'); 
const { Login, Registration, VerifyOtp, ResetPassword, ResendOtp, SignOut } = require('../controllers/auth.controllers');
const routers = express.Router() ; 

const RegistrationValidationMiddleware = [
    body("userName")
    .trim()
    .isLength({min : 3 })
    .withMessage('User Name Must be contain Atleast 3 character'),
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Provide Authentic Email'),
    body('password')
        .isLength({min : 6 , max : 18})
        .withMessage('Must Be Contain 6 character')
];
const LoginValidationMiddleware = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Provide Authentic Email"),
  body("password")
    .trim()
    .isLength({ min: 6, max: 18 })
    .withMessage("Must Be Contain 6 character"),
];

const ResetPasswordValidationMiddleware = [
  body("NewPassword")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Must Be Contain 6 character"),
];

const OtpValidationMiddleware = [
    body('otp')
        .trim()
        .isLength({min : 6 , max : 6})
        .withMessage('Must Be Contain Only 6 character in otp')
]

routers.post("/Registration", RegistrationValidationMiddleware, Registration);
routers.post('/login', LoginValidationMiddleware, Login)
routers.post('/otp', OtpValidationMiddleware, VerifyOtp); 
routers.post("/resetPassword", ResetPasswordValidationMiddleware ,ResetPassword );
routers.get("/resendOtp", ResendOtp);
routers.post("/signOut", SignOut);

module.exports = routers ; 