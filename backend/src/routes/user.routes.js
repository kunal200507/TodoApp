import {Router} from 'express'
//controller import
import {
    userRegister,
    userLogin,
    userLogout
} from '../controllers/user.controller.js'
//middleware import
import {
    checkRefreshToken
} from '../middleware/user.middleware.js'

const router = Router()

router.route("/register").post(
    userRegister
)
router.route("/login").post(
    userLogin
)
router.route("/logout").post(
    checkRefreshToken,
    userLogout
)

export default router