// Author: TrungQuanDev: https://youtube.com/@trungquandev
import { StatusCodes } from 'http-status-codes'
import ms from 'ms'
import { ACCESS_TOKEN_SECRET_SIGNATURE, JwtProvider, REFRESH_TOKEN_SECRET_SIGNATURE } from '~/providers/JwtProvider'
import { MOCK_DATABASE_LEVEL_1 } from '~/models/mockDatabase-level-1'
import { MOCK_DATABASE_LEVEL_2 } from '~/models/mockDatabase-level-2'
import { MOCK_DATABASE_LEVEL_3 } from '~/models/mockDatabase-level-3'

/**
 * Mock nhanh thông tin user thay vì phải tạo Database rồi query.
 * Nếu muốn học kỹ và chuẩn chỉnh đầy đủ hơn thì xem Playlist này nhé:
 * https://www.youtube.com/playlist?list=PLP6tw4Zpj-RIMgUPYxhLBVCpaBs94D73V
 */

const login = async (req, res) => {
  try {
    if (req.body.email !== MOCK_DATABASE_LEVEL_3.EMAIL || req.body.password !== MOCK_DATABASE_LEVEL_3.PASSWORD) {
      res.status(StatusCodes.FORBIDDEN).json({ message: 'Your email or password is incorrect!' })
      return
    }

    // Trường hợp nhập đúng thông tin tài khoản, tạo token và trả về cho phía Client
    const userInfo = {
      id: MOCK_DATABASE_LEVEL_3.ID,
      email: MOCK_DATABASE_LEVEL_3.EMAIL,
      // role: MOCK_DATABASE_LEVEL_1.ROLE
      // role: MOCK_DATABASE_LEVEL_2.ROLE
      role: MOCK_DATABASE_LEVEL_3.ROLES
    }
    // Tạo ra 2 loại token, accessToken và refreshToken để trả về cho phía FE
    const accessToken = await JwtProvider.generateToken(
      userInfo,
      ACCESS_TOKEN_SECRET_SIGNATURE,
      '1h'
      // 5
    )
    const refreshToken = await JwtProvider.generateToken(
      userInfo,
      REFRESH_TOKEN_SECRET_SIGNATURE,
      '14 days'
      // 15
    )

    /**
 * Xử lý trường hợp trả về http only cookie cho phía trình duyệt
 * Về cái maxAge và thư viện ms: https://expressjs.com/en/api.html
 * Đối với cái maxAge - thời gian sống của Cookie thì chúng ta sẽ để tối đa là 14 ngày, tuỳ dự án. Lưu ý
   thời gian sống của cookie khác với cái thời gian sống của token nhé. Đừng bị nhầm lẫn :D
 */
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: ms('14 days')
    })
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: ms('14 days')
    })

    res.status(StatusCodes.OK).json({
      ...userInfo,
      accessToken,
      refreshToken
    })
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(error)
  }
}

const logout = async (req, res) => {
  try {
    // Xóa cookie - đơn giản làm ngược lại so với việc gián cookie ở hàm login
    res.clearCookie('accessToken')
    res.clearCookie('refreshToken')

    res.status(StatusCodes.OK).json({ message: 'Logout API success!' })
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(error)
  }
}

const refreshToken = async (req, res) => {
  try {
    // Cách 1: Lấy luôn từ Cookie đã đính kèm vào request
    const refreshTokenFromCookie = req.cookies?.refreshToken

    // Cách 2: Từ localstorage phía FE sẽ truyền vào body khi gọi API
    const refreshTokenFromBody = req.body?.refreshToken

    // Verify / giải mã cái refresh token xem có hợp lệ không
    const refreshTokenDecoded = await JwtProvider.verifyToken
    (
      refreshTokenFromCookie,
      // refreshTokenFromBody,
      REFRESH_TOKEN_SECRET_SIGNATURE
    )

    // Đoạn này vì chúng ta chỉ lưu những thông tin unique và cố định của user trong token rồi,
    // vì vậy có thể lấy luôn từ decoded ra, tiết kiệm query vào DB để lấy data mới.
    const userInfo = {
      id: refreshTokenDecoded.id,
      email: refreshTokenDecoded.email,
      role: refreshTokenDecoded.role
    }
    console.log('🚀 ~ refreshToken ~ userInfo:', userInfo)

    // Tạo accessToken mới
    const accessToken = await JwtProvider.generateToken(
      userInfo,
      ACCESS_TOKEN_SECRET_SIGNATURE,
      // 5
      '1h'
    )
    // Res lại cookie accessToken mới cho trường hợp sử dụng cookie
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: ms('14 days')
    })
    // Trả về accessToken mới cho trường hợp FE cần update lại trong localStorage
    res.status(StatusCodes.OK).json({ accessToken })
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ message: 'refresh token API failed!' })
  }
}

export const userController = {
  login,
  logout,
  refreshToken
}
