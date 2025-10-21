/**
 * Mock nhanh thông tin user thay vì phải tạo Database rồi query.
 * Nếu muốn học kỹ và chuẩn chỉnh đầy đủ hơn thì xem Playlist này nhé:
 * https://www.youtube.com/playlist?list=PLPt6tw4Zpj-RIMyUPYxhLBVCpaBs94D73V
 */

//  * Level 1: Đơn giản nhất và cũng khá phổ biến, đó là một user chỉ được gắn với một quyền hạn duy nhất.
export const MOCK_ROLES_LEVEL_1 = {
  CLIENT: 'client',
  MODERATOR: 'moderator',
  ADMIN: 'admin'
}
export const MOCK_DATABASE_LEVEL_1 = {
  ID: 'trungquandev-sample-id-12345678',
  EMAIL: 'orangematernity@gmail.com',
  PASSWORD: 'trungquandev@123',
  ROLE: MOCK_ROLES_LEVEL_1.CLIENT
}