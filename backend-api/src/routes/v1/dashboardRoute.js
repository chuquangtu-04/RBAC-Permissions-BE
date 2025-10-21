// Author: TrungQuanDev: https://youtube.com/@trungquandev
import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { dashboardController } from '~/controllers/dashboardController'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { rbacMiddleware_Level_1 } from '~/middlewares/rbacMiddleware-Level-1'
import { MOCK_ROLES_LEVEL_1 } from '~/models/mockDatabase-level-1'
import { rbacMiddleware_Level_2 } from '~/middlewares/rbacMiddleware-Level-2'
import { rbacMiddleware_Level_3 } from '~/middlewares/rbacMiddleware-Level-3'
const Router = express.Router()

Router.route('/access')
  .get(authMiddleware.isAuthorized, dashboardController.access)

// Ví dụ API /messages cần quyền admin hoặc moderator để truy cập:
Router.route('/messages')
  .get(
    authMiddleware.isAuthorized,
    // rbacMiddleware_Level_1.isValidPermission(
    //   [
    //     MOCK_ROLES_LEVEL_1.MODERATOR,
    //     MOCK_ROLES_LEVEL_1.ADMIN
    //   ]
    // ),
    // rbacMiddleware_Level_2.isValidPermission(['read_messages']),
    rbacMiddleware_Level_3.isValidPermission(['read_support']),
    (req, res) => {
      res.status(StatusCodes.OK).json({ message: 'Truy cập API GET: /messages thành công!' })
    }
  )
  // Ví dụ API /admin-tools cần quyền admin truy cập:
Router.route('/admin-tools')
  .get(
    authMiddleware.isAuthorized,
    // rbacMiddleware_Level_1.isValidPermission(
    //   [
    //     MOCK_ROLES_LEVEL_1.ADMIN
    //   ]
    // ),
    rbacMiddleware_Level_3.isValidPermission(['read_admin_tools']),
    (req, res) => {
      res.status(StatusCodes.OK).json({ message: 'Truy cập API GET: /Admin-tools thành công!' })
    }
  )

export const dashboardRoute = Router
