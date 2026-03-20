// --- CẤU HÌNH LIÊN KẾT SERVER (BACKEND) ---
// Bạn dán link App Script (đuôi /exec) vào đây. 
// Khi nào muốn Test thì thay link Test vào, khi nào chạy thật thì thay link Thật vào.
export const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzM2E5Ef0P79-fRhBXqNKRg4Qv_RA8nAlpQHO1U0zZq0QaSBAUXzyoDrWFdkdM7UaC8DA/exec';

// ---------------------------------------------------------
// DỮ LIỆU KHỞI TẠO MẶC ĐỊNH
export const INITIAL_CLUBS = [
    { id: '1', name: 'Tin tức - Sự kiện', description: 'Cập nhật tin tức mới nhất', icon: 'Flag', coverImage: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d' },
    { id: '2', name: 'Nhiệm vụ', description: 'Giáo viên giao nhiệm vụ', icon: 'BookOpen', coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6' },
    { id: '3', name: 'Góc truyền cảm hứng', description: 'Học sinh chia sẻ thông tin', icon: 'Heart', coverImage: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18' },
    { id: '4', name: 'Góc đồng đội', description: 'Sản phẩm nhóm', icon: 'Star', coverImage: 'https://images.unsplash.com/photo-1526638684360-95903f323e43' },
    { id: '5', name: 'Học liệu dùng chung', description: 'Học liệu dùng chung', icon: 'BookOpen', coverImage: 'https://images.unsplash.com/photo-1507842217121-ad957602706d' },
    { id: '6', name: 'Sản phẩm cá nhân', description: 'Sản phẩm cá nhân', icon: 'Activity', coverImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528' }
];

export const INITIAL_SUBCATEGORIES = [];
export const INITIAL_POSTS = [];
export const INITIAL_SUB_CATEGORIES = [];
