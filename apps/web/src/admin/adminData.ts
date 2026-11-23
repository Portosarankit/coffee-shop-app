export interface AdminMenuItem {
  id: string;
  nameTh: string;
  nameEn: string;
  nameZh: string;
  category: 'coffee' | 'non-coffee' | 'bakery';
  price: number;
  inStock: boolean;
  image: string;
}

export interface AdminOrderItem {
  id: string;
  nameTh: string;
  nameEn: string;
  quantity: number;
  sweetness: string;
  size: string;
  addons?: string[];
  price: number;
}

export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  items: AdminOrderItem[];
  total: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Completed';
  createdAt: string;
}

export const INITIAL_MENU: AdminMenuItem[] = [
  {
    id: '1',
    nameTh: 'ลาเต้เย็น',
    nameEn: 'Iced Latte',
    nameZh: '冰拿铁',
    category: 'coffee',
    price: 95,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    nameTh: 'คาปูชิโน่ร้อน',
    nameEn: 'Hot Cappuccino',
    nameZh: '热卡布奇诺',
    category: 'coffee',
    price: 85,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '3',
    nameTh: 'มัทฉะลาเต้',
    nameEn: 'Matcha Latte',
    nameZh: '抹茶拿铁',
    category: 'non-coffee',
    price: 110,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '4',
    nameTh: 'ครัวซองต์เนยสด',
    nameEn: 'Butter Croissant',
    nameZh: '牛角面包',
    category: 'bakery',
    price: 75,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400',
  },
];

export const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: 'ord-101',
    orderNumber: '#PORTO-001',
    customerName: 'คุณสมชาย (Somchai)',
    items: [
      { id: '1', nameTh: 'ลาเต้เย็น', nameEn: 'Iced Latte', quantity: 2, sweetness: '50%', size: 'Regular', addons: ['Oat Milk'], price: 95 }
    ],
    total: 210,
    status: 'Pending',
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
  },
  {
    id: 'ord-102',
    orderNumber: '#PORTO-002',
    customerName: 'คุณแอนนา (Anna)',
    items: [
      { id: '3', nameTh: 'มัทฉะลาเต้', nameEn: 'Matcha Latte', quantity: 1, sweetness: '25%', size: 'Large', price: 110 },
      { id: '4', nameTh: 'ครัวซองต์เนยสด', nameEn: 'Butter Croissant', quantity: 1, sweetness: 'N/A', size: 'Standard', price: 75 }
    ],
    total: 185,
    status: 'Preparing',
    createdAt: new Date(Date.now() - 35 * 60000).toISOString(),
  },
  {
    id: 'ord-103',
    orderNumber: '#PORTO-003',
    customerName: 'คุณเคน (Ken)',
    items: [
      { id: '2', nameTh: 'คาปูชิโน่ร้อน', nameEn: 'Hot Cappuccino', quantity: 1, sweetness: '100%', size: 'Regular', price: 85 }
    ],
    total: 85,
    status: 'Ready',
    createdAt: new Date(Date.now() - 60 * 60000).toISOString(),
  }
];

export const ADMIN_LABELS = {
  th: {
    title: 'ระบบจัดการร้านปอร์โต คอฟฟี่',
    subtitle: 'แผงควบคุมผู้ดูแลระบบ (Additive Admin Dashboard)',
    pinPrompt: 'กรุณาใส่รหัสผ่านผู้ดูแลระบบเพื่อเข้าสู่ระบบ',
    pinPlaceholder: 'รหัสผ่าน (PIN: 1234)',
    loginBtn: 'เข้าสู่ระบบ',
    logoutBtn: 'ออกจากระบบ',
    hint: '💡 คำแนะนำสำหรับเดโม: ใช้รหัส PIN 1234',
    invalidPin: 'รหัสผ่านไม่ถูกต้อง (ลองใช้ 1234)',
    tabs: {
      overview: 'ภาพรวมระบบ',
      orders: 'จัดการออเดอร์',
      menu: 'จัดการเมนูเครื่องดื่ม'
    },
    kpi: {
      revenue: "รายได้วันนี้ (Today's Revenue)",
      orders: 'ออเดอร์ทั้งหมด (Total Orders)',
      active: 'กำลังดำเนินการ (Active/Pending)',
      menuCount: 'รายการสินค้า (Menu Items)'
    },
    orders: {
      title: 'รายการออเดอร์ลูกค้าแบบเรียลไทม์',
      searchPlaceholder: 'ค้นหาเลขออเดอร์หรือชื่อลูกค้า...',
      statusFilter: 'กรองตามสถานะ:',
      all: 'ทั้งหมด',
      pending: 'รอดำเนินการ (Pending)',
      preparing: 'กำลังเตรียม (Preparing)',
      ready: 'พร้อมเสิร์ฟ (Ready)',
      completed: 'เสร็จสิ้น (Completed)',
      items: 'รายการ:',
      sweetness: 'ความหวาน:',
      size: 'ขนาด:',
      addons: 'เพิ่มเติมน:',
      updateStatus: 'เปลี่ยนสถานะ:',
      empty: 'ไม่พบออเดอร์ในระบบ'
    },
    menu: {
      title: 'จัดการรายการเมนูเครื่องดื่มและเบเกอรี่',
      addBtn: '+ เพิ่มเมนูใหม่',
      editBtn: 'แก้ไข',
      deleteBtn: 'ลบ',
      inStock: 'มีสินค้า (In Stock)',
      outOfStock: 'สินค้าหมด (Out of Stock)',
      category: 'หมวดหมู่:',
      categories: {
        coffee: 'กาแฟ (Coffee)',
        'non-coffee': 'เครื่องดื่มอื่นๆ (Non-Coffee)',
        bakery: 'เบเกอรี่ (Bakery)'
      },
      price: 'ราคา (บาท):',
      nameTh: 'ชื่อภาษาไทย:',
      nameEn: 'ชื่อภาษาอังกฤษ:',
      nameZh: 'ชื่อภาษาจีน:',
      imageUrl: 'ลิงก์รูปภาพ (Image URL):',
      save: 'บันทึกข้อมูล',
      cancel: 'ยกเลิก',
      modalAdd: 'เพิ่มเมนูเครื่องดื่มใหม่',
      modalEdit: 'แก้ไขเมนูเครื่องดื่ม'
    }
  },
  en: {
    title: 'Porto Coffee Admin Management',
    subtitle: 'Additive Admin Control Panel',
    pinPrompt: 'Please enter admin PIN to access dashboard',
    pinPlaceholder: 'PIN code (Hint: 1234)',
    loginBtn: 'Login',
    logoutBtn: 'Logout',
    hint: '💡 Demo PIN hint: 1234',
    invalidPin: 'Invalid PIN (Try 1234)',
    tabs: {
      overview: 'Overview',
      orders: 'Order Management',
      menu: 'Menu Management'
    },
    kpi: {
      revenue: "Today's Revenue",
      orders: 'Total Orders',
      active: 'Active / Pending',
      menuCount: 'Total Menu Items'
    },
    orders: {
      title: 'Live Customer Order Management',
      searchPlaceholder: 'Search order ID or customer name...',
      statusFilter: 'Filter Status:',
      all: 'All',
      pending: 'Pending',
      preparing: 'Preparing',
      ready: 'Ready',
      completed: 'Completed',
      items: 'Items:',
      sweetness: 'Sweetness:',
      size: 'Size:',
      addons: 'Add-ons:',
      updateStatus: 'Update Status:',
      empty: 'No orders found'
    },
    menu: {
      title: 'Beverage & Bakery Menu Management',
      addBtn: '+ Add New Item',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      inStock: 'In Stock',
      outOfStock: 'Out of Stock',
      category: 'Category:',
      categories: {
        coffee: 'Coffee',
        'non-coffee': 'Non-Coffee',
        bakery: 'Bakery'
      },
      price: 'Price (THB):',
      nameTh: 'Name (Thai):',
      nameEn: 'Name (English):',
      nameZh: 'Name (Chinese):',
      imageUrl: 'Image URL:',
      save: 'Save Item',
      cancel: 'Cancel',
      modalAdd: 'Add New Menu Item',
      modalEdit: 'Edit Menu Item'
    }
  },
  zh: {
    title: 'Porto Coffee 管理后台',
    subtitle: '独立隔离管理员控制面板',
    pinPrompt: '请输入管理员PIN码以访问控制面板',
    pinPlaceholder: 'PIN码 (提示: 1234)',
    loginBtn: '登录',
    logoutBtn: '登出',
    hint: '💡 演示PIN提示: 1234',
    invalidPin: 'PIN码错误 (试用 1234)',
    tabs: {
      overview: '概览',
      orders: '订单管理',
      menu: '菜单管理'
    },
    kpi: {
      revenue: '今日营业额',
      orders: '总订单数',
      active: '进行中/待处理',
      menuCount: '菜品总数'
    },
    orders: {
      title: '实时客户订单管理',
      searchPlaceholder: '搜索订单号或客户姓名...',
      statusFilter: '按状态筛选:',
      all: '全部',
      pending: '待处理 (Pending)',
      preparing: '制作中 (Preparing)',
      ready: '待取餐 (Ready)',
      completed: '已完成 (Completed)',
      items: '商品:',
      sweetness: '甜度:',
      size: '杯型:',
      addons: '加料:',
      updateStatus: '更新状态:',
      empty: '未找到订单'
    },
    menu: {
      title: '饮品及烘焙菜单管理',
      addBtn: '+ 添加新菜品',
      editBtn: '编辑',
      deleteBtn: '删除',
      inStock: '有货',
      outOfStock: '售罄',
      category: '分类:',
      categories: {
        coffee: '咖啡',
        'non-coffee': '非咖啡',
        bakery: '烘焙糕点'
      },
      price: '价格 (泰铢):',
      nameTh: '泰文名称:',
      nameEn: '英文名称:',
      nameZh: '中文名称:',
      imageUrl: '图片链接 (Image URL):',
      save: '保存',
      cancel: '取消',
      modalAdd: '添加新菜单项',
      modalEdit: '编辑菜单项'
    }
  }
};
