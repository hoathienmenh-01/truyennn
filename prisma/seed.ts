import { PrismaClient, Role, OrderStatus, PaymentMethod, PaymentStatus, DiscountType, NotificationType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.address.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.banner.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.page.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = await bcrypt.hash("Password123", 12);

  // ─── USERS ───
  console.log("Creating users...");

  const superAdmin = await prisma.user.create({
    data: {
      email: "superadmin@bookverse.vn",
      phone: "0900000001",
      password: hashedPassword,
      name: "Super Admin",
      role: Role.SUPER_ADMIN,
      emailVerified: new Date(),
      isActive: true,
    },
  });

  const admin1 = await prisma.user.create({
    data: {
      email: "admin1@bookverse.vn",
      phone: "0900000002",
      password: hashedPassword,
      name: "Admin Nguyễn",
      role: Role.ADMIN,
      emailVerified: new Date(),
      isActive: true,
    },
  });

  const admin2 = await prisma.user.create({
    data: {
      email: "admin2@bookverse.vn",
      phone: "0900000003",
      password: hashedPassword,
      name: "Admin Trần",
      role: Role.ADMIN,
      emailVerified: new Date(),
      isActive: true,
    },
  });

  const staffUsers = [];
  for (let i = 1; i <= 10; i++) {
    const staff = await prisma.user.create({
      data: {
        email: `staff${i}@bookverse.vn`,
        phone: `0900000${(100 + i).toString().slice(1)}`,
        password: hashedPassword,
        name: `Nhân viên ${i}`,
        role: Role.STAFF,
        emailVerified: new Date(),
        isActive: true,
      },
    });
    staffUsers.push(staff);
  }

  const customerUsers = [];
  const customerNames = [
    "Nguyễn Văn An", "Trần Thị Bình", "Lê Văn Cường", "Phạm Thị Dung",
    "Hoàng Văn Em", "Vũ Thị Phương", "Đặng Văn Giang", "Bùi Thị Hương",
    "Đỗ Văn Inh", "Ngô Thị Kiều", "Dương Văn Lâm", "Lý Thị Mai",
    "Phan Văn Nam", "Trịnh Thị Oanh", "Hồ Văn Phúc", "Mai Thị Quỳnh",
    "Đinh Văn Rạng", "Lưu Thị Sương", "Tạ Văn Thắng", "Thái Thị Uyên",
    "Chu Văn Vinh", "Tô Thị Xuyến", "Hà Văn Yên", "Cao Thị Ánh",
    "Nghiêm Văn Bảo", "Đoàn Thị Cúc", "Tống Văn Đạt", "La Thị Giang",
    "Khuất Văn Hải", "Lương Thị Hồng", "Tăng Văn Khánh", "Quách Thị Lan",
    "Phùng Văn Minh", "Vương Thị Ngọc", "Trương Văn Phong", "Lâm Thị Quế",
    "Hứa Văn Sơn", "Thạch Thị Tâm", "Châu Văn Tùng", "Diệp Thị Vân",
    "Thân Văn Xuân", "Cấn Thị Yến", "Khương Văn Anh", "Bạch Thị Bích",
    "Từ Văn Công", "Mạc Thị Diệp", "Quản Văn Dũng", "Giáp Thị Hạnh",
    "Sử Văn Hiếu", "Vi Thị Hoa",
  ];

  for (let i = 0; i < 50; i++) {
    const customer = await prisma.user.create({
      data: {
        email: `customer${i + 1}@gmail.com`,
        phone: `091${String(i + 1).padStart(7, "0")}`,
        password: hashedPassword,
        name: customerNames[i],
        role: Role.CUSTOMER,
        emailVerified: new Date(),
        isActive: true,
        loyaltyPoints: Math.floor(Math.random() * 5000),
      },
    });
    customerUsers.push(customer);
  }

  // ─── CATEGORIES ───
  console.log("Creating categories...");

  const categoriesData = [
    {
      name: "Văn học Việt Nam",
      slug: "van-hoc-viet-nam",
      description: "Tác phẩm văn học Việt Nam qua các thời kỳ",
      children: [
        { name: "Văn học cổ điển", slug: "van-hoc-co-dien", description: "Truyện Kiều, Lục Vân Tiên..." },
        { name: "Văn học hiện đại", slug: "van-hoc-hien-dai", description: "Tác phẩm từ thế kỷ 20" },
        { name: "Văn học đương đại", slug: "van-hoc-duong-dai", description: "Tác phẩm đương đại Việt Nam" },
      ],
    },
    {
      name: "Văn học nước ngoài",
      slug: "van-hoc-nuoc-ngoai",
      description: "Tác phẩm văn học dịch từ khắp thế giới",
      children: [
        { name: "Văn học Anh - Mỹ", slug: "van-hoc-anh-my", description: "Tác phẩm từ Anh và Mỹ" },
        { name: "Văn học Pháp", slug: "van-hoc-phap", description: "Tác phẩm từ Pháp" },
        { name: "Văn học Nhật Bản", slug: "van-hoc-nhat-ban", description: "Tác phẩm từ Nhật Bản" },
        { name: "Văn học Trung Quốc", slug: "van-hoc-trung-quoc", description: "Tác phẩm từ Trung Quốc" },
      ],
    },
    {
      name: "Kinh tế - Kinh doanh",
      slug: "kinh-te-kinh-doanh",
      description: "Sách về kinh tế, khởi nghiệp, quản trị",
      children: [
        { name: "Khởi nghiệp", slug: "khoi-nghiep", description: "Sách về startup và khởi nghiệp" },
        { name: "Quản trị", slug: "quan-tri", description: "Quản trị doanh nghiệp" },
        { name: "Marketing - Bán hàng", slug: "marketing-ban-hang", description: "Marketing và bán hàng" },
      ],
    },
    {
      name: "Khoa học - Công nghệ",
      slug: "khoa-hoc-cong-nghe",
      description: "Sách khoa học và công nghệ",
      children: [
        { name: "Lập trình", slug: "lap-trinh", description: "Sách về lập trình" },
        { name: "Khoa học thường thức", slug: "khoa-hoc-thuong-thuc", description: "Khoa học phổ thông" },
      ],
    },
    {
      name: "Tâm lý - Kỹ năng sống",
      slug: "tam-ly-ky-nang-song",
      description: "Sách tâm lý và phát triển bản thân",
      children: [
        { name: "Tâm lý học", slug: "tam-ly-hoc", description: "Sách tâm lý học" },
        { name: "Kỹ năng sống", slug: "ky-nang-song", description: "Phát triển kỹ năng cá nhân" },
        { name: "Truyền cảm hứng", slug: "truyen-cam-hung", description: "Sách truyền cảm hứng" },
      ],
    },
    {
      name: "Thiếu nhi",
      slug: "thieu-nhi",
      description: "Sách dành cho thiếu nhi",
      children: [
        { name: "Truyện cổ tích", slug: "truyen-co-tich", description: "Truyện cổ tích Việt Nam và thế giới" },
        { name: "Truyện tranh", slug: "truyen-tranh", description: "Truyện tranh thiếu nhi" },
      ],
    },
  ];

  const allCategories = [];

  for (const cat of categoriesData) {
    const { children, ...parentData } = cat;
    const parent = await prisma.category.create({ data: parentData });
    allCategories.push(parent);

    for (const child of children) {
      const childCat = await prisma.category.create({
        data: { ...child, parentId: parent.id },
      });
      allCategories.push(childCat);
    }
  }

  // ─── TAGS ───
  console.log("Creating tags...");

  const tagNames = [
    "Bán chạy", "Mới xuất bản", "Giảm giá", "Độc quyền",
    "Sách hay", "Best seller", "Sách hot", "Đáng đọc",
    "Kinh điển", "Hiện đại", "Tâm đắc", "Yêu thích",
  ];

  const tags = [];
  for (const name of tagNames) {
    const tag = await prisma.tag.create({
      data: {
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
      },
    });
    tags.push(tag);
  }

  // ─── PRODUCTS ───
  console.log("Creating products...");

  const productData = [
    { name: "Nhà Giả Kim", slug: "nha-gia-kim", price: 68000, compareAtPrice: 85000, costPrice: 45000, stock: 150, categorySlug: "van-hoc-nuoc-ngoai", description: "Cuốn sách nổi tiếng của Paulo Coelho kể về hành trình của chàng chăn cừu Santiago đi tìm kho báu. Một câu chuyện đầy cảm hứng về việc theo đuổi ước mơ.", shortDescription: "Hành trình theo đuổi ước mơ của chàng chăn cừu Santiago" },
    { name: "Đắc Nhân Tâm", slug: "dac-nhan-tam", price: 86000, compareAtPrice: 108000, costPrice: 55000, stock: 200, categorySlug: "tam-ly-hoc", description: "Cuốn sách kinh điển của Dale Carnegie về nghệ thuật đối nhân xử thế, giúp bạn xây dựng mối quan hệ tốt đẹp và thành công trong cuộc sống.", shortDescription: "Nghệ thuật đối nhân xử thế để thành công" },
    { name: "Truyện Kiều", slug: "truyen-kieu", price: 95000, compareAtPrice: 120000, costPrice: 60000, stock: 80, categorySlug: "van-hoc-co-dien", description: "Kiệt tác của đại thi hào Nguyễn Du, kể về cuộc đời đầy sóng gió của nàng Thúy Kiều. Một tác phẩm bất hủ của văn học Việt Nam.", shortDescription: "Kiệt tác văn học Việt Nam của Nguyễn Du" },
    { name: "Sapiens: Lược Sử Loài Người", slug: "sapiens-luoc-su-loai-nguoi", price: 165000, compareAtPrice: 199000, costPrice: 110000, stock: 120, categorySlug: "khoa-hoc-thuong-thuc", description: "Cuốn sách best-seller của Yuval Noah Harari khám phá lịch sử loài người từ thời kỳ đồ đá đến kỷ nguyên hiện đại.", shortDescription: "Lịch sử loài người từ thuở sơ khai đến hiện đại" },
    { name: "Dế Mèn Phiêu Lưu Ký", slug: "de-men-phieu-luu-ky", price: 45000, compareAtPrice: 55000, costPrice: 25000, stock: 300, categorySlug: "truyen-co-tich", description: "Tác phẩm kinh điển của nhà văn Tô Hoài kể về cuộc phiêu lưu của chú Dế Mèn. Một câu chuyện đầy màu sắc và bài học ý nghĩa cho thiếu nhi.", shortDescription: "Cuộc phiêu lưu kỳ thú của chú Dế Mèn" },
    { name: "Khởi Nghiệp Tinh Gọn", slug: "khoi-nghiep-tinh-gon", price: 129000, compareAtPrice: 159000, costPrice: 85000, stock: 90, categorySlug: "khoi-nghiep", description: "The Lean Startup của Eric Ries - cuốn sách gối đầu giường của mọi startup founder. Học cách xây dựng sản phẩm MVP và pivot khi cần thiết.", shortDescription: "Phương pháp khởi nghiệp hiện đại cho startup" },
    { name: "Rừng Na Uy", slug: "rung-na-uy", price: 105000, compareAtPrice: 130000, costPrice: 70000, stock: 110, categorySlug: "van-hoc-nhat-ban", description: "Tiểu thuyết nổi tiếng của Haruki Murakami về tình yêu, nỗi nhớ và sự mất mát. Một câu chuyện đẹp và buồn về tuổi trẻ.", shortDescription: "Tình yêu và nỗi nhớ trong văn chương Murakami" },
    { name: "Tư Duy Nhanh Và Chậm", slug: "tu-duy-nhanh-va-cham", price: 189000, compareAtPrice: 229000, costPrice: 130000, stock: 75, categorySlug: "tam-ly-hoc", description: "Thinking, Fast and Slow của Daniel Kahneman - Nobel Kinh tế. Khám phá cách bộ não con người đưa ra quyết định.", shortDescription: "Khám phá cơ chế tư duy của não bộ con người" },
    { name: "Mắt Biếc", slug: "mat-biec", price: 78000, compareAtPrice: 95000, costPrice: 50000, stock: 180, categorySlug: "van-hoc-hien-dai", description: "Tác phẩm nổi tiếng của Nguyễn Nhật Ánh về mối tình đơn phương của chàng Ngạn dành cho cô Hà Lan. Một câu chuyện tình buồn và đẹp.", shortDescription: "Chuyện tình buồn của Ngạn và Hà Lan" },
    { name: "Clean Code", slug: "clean-code", price: 220000, compareAtPrice: 280000, costPrice: 150000, stock: 60, categorySlug: "lap-trinh", description: "Cuốn sách kinh điển của Robert C. Martin về nghệ thuật viết code sạch. Hướng dẫn các nguyên tắc và thực hành để trở thành lập trình viên chuyên nghiệp.", shortDescription: "Nghệ thuật viết code sạch cho lập trình viên" },
    { name: "Tuổi Trẻ Đáng Giá Bao Nhiêu", slug: "tuoi-tre-dang-gia-bao-nhieu", price: 65000, compareAtPrice: 79000, costPrice: 40000, stock: 250, categorySlug: "truyen-cam-hung", description: "Cuốn sách truyền cảm hứng của Rosie Nguyễn dành cho người trẻ. Những bài học về cách sống, cách học và cách theo đuổi đam mê.", shortDescription: "Bài học quý giá cho người trẻ" },
    { name: "Tam Quốc Diễn Nghĩa", slug: "tam-quoc-dien-nghia", price: 350000, compareAtPrice: 420000, costPrice: 250000, stock: 40, categorySlug: "van-hoc-trung-quoc", description: "Bộ tiểu thuyết lịch sử vĩ đại của La Quán Trung kể về thời kỳ Tam Quốc phân tranh. Một tác phẩm kinh điển của văn học Trung Hoa.", shortDescription: "Tiểu thuyết lịch sử kinh điển thời Tam Quốc" },
    { name: "Nghĩ Giàu Làm Giàu", slug: "nghi-giau-lam-giau", price: 98000, compareAtPrice: 120000, costPrice: 65000, stock: 170, categorySlug: "khoi-nghiep", description: "Think and Grow Rich của Napoleon Hill - cuốn sách đã thay đổi cuộc đời hàng triệu người. 13 nguyên tắc để đạt được sự giàu có và thành công.", shortDescription: "13 nguyên tắc để đạt được sự giàu có" },
    { name: "Cho Tôi Xin Một Vé Đi Tuổi Thơ", slug: "cho-toi-xin-mot-ve-di-tuoi-tho", price: 55000, compareAtPrice: 69000, costPrice: 35000, stock: 220, categorySlug: "van-hoc-duong-dai", description: "Tác phẩm hài hước và sâu sắc của Nguyễn Nhật Ánh về tuổi thơ. Những câu chuyện khiến bạn cười và rơi nước mắt.", shortDescription: "Hành trình trở về tuổi thơ đầy cảm xúc" },
    { name: "7 Thói Quen Hiệu Quả", slug: "7-thoi-quen-hieu-qua", price: 145000, compareAtPrice: 179000, costPrice: 95000, stock: 130, categorySlug: "ky-nang-song", description: "The 7 Habits of Highly Effective People của Stephen Covey. Bảy thói quen giúp bạn trở nên hiệu quả và thành công trong công việc lẫn cuộc sống.", shortDescription: "Bảy thói quen để thành công trong cuộc sống" },
    { name: "Hoàng Tử Bé", slug: "hoang-tu-be", price: 52000, compareAtPrice: 65000, costPrice: 30000, stock: 280, categorySlug: "van-hoc-phap", description: "Le Petit Prince của Antoine de Saint-Exupéry - câu chuyện cổ tích dành cho người lớn. Một kiệt tác văn học được yêu thích trên toàn thế giới.", shortDescription: "Câu chuyện cổ tích dành cho người lớn" },
    { name: "Marketing 4.0", slug: "marketing-4-0", price: 135000, compareAtPrice: 165000, costPrice: 90000, stock: 85, categorySlug: "marketing-ban-hang", description: "Marketing 4.0 của Philip Kotler - cha đẻ marketing hiện đại. Hướng dẫn chuyển đổi từ marketing truyền thống sang digital trong kỷ nguyên số.", shortDescription: "Chiến lược marketing trong kỷ nguyên số" },
    { name: "Tắt Đèn", slug: "tat-den", price: 62000, compareAtPrice: 78000, costPrice: 40000, stock: 100, categorySlug: "van-hoc-hien-dai", description: "Tác phẩm hiện thực phê phán của Ngô Tất Tố về cuộc sống người nông dân Việt Nam trước Cách mạng tháng Tám. Hình tượng chị Dậu đã trở thành biểu tượng.", shortDescription: "Bức tranh hiện thực về người nông dân Việt Nam" },
    { name: "Đời Ngắn Đừng Ngủ Dài", slug: "doi-ngan-dung-ngu-dai", price: 59000, compareAtPrice: 72000, costPrice: 38000, stock: 190, categorySlug: "truyen-cam-hung", description: "Những bài viết ngắn đầy cảm hứng của Robin Sharma về cách sống một cuộc đời ý nghĩa. Đừng lãng phí thời gian, hãy sống hết mình.", shortDescription: "Sống trọn vẹn từng khoảnh khắc cuộc đời" },
    { name: "Sherlock Holmes Toàn Tập", slug: "sherlock-holmes-toan-tap", price: 280000, compareAtPrice: 350000, costPrice: 190000, stock: 50, categorySlug: "van-hoc-anh-my", description: "Toàn bộ các vụ án của thám tử Sherlock Holmes do Arthur Conan Doyle sáng tác. Những câu chuyện trinh thám kinh điển làm say mê hàng triệu độc giả.", shortDescription: "Tuyển tập những vụ án của thám tử lừng danh" },
  ];

  const products = [];
  for (const p of productData) {
    const category = allCategories.find((c) => c.slug === p.categorySlug);
    if (!category) continue;

    const product = await prisma.product.create({
      data: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        shortDescription: p.shortDescription,
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        costPrice: p.costPrice,
        stock: p.stock,
        lowStockThreshold: 5,
        sku: `SKU-${p.slug.toUpperCase()}`,
        categoryId: category.id,
        isActive: true,
        isFeatured: Math.random() > 0.7,
        viewCount: Math.floor(Math.random() * 10000),
        salesCount: Math.floor(Math.random() * 500),
        avgRating: 3.5 + Math.random() * 1.5,
        reviewCount: Math.floor(Math.random() * 50),
        seoTitle: p.name,
        seoDescription: p.shortDescription,
        weight: 0.2 + Math.random() * 1.5,
      },
    });
    products.push(product);

    // Product images
    const colors = ["#E2E8F0", "#CBD5E1", "#94A3B8", "#64748B", "#475569"];
    for (let i = 0; i < 3 + Math.floor(Math.random() * 3); i++) {
      await prisma.productImage.create({
        data: {
          url: `https://picsum.photos/seed/${p.slug}-${i}/600/800`,
          alt: `${p.name} - Ảnh ${i + 1}`,
          sortOrder: i,
          productId: product.id,
        },
      });
    }

    // Product variants
    if (Math.random() > 0.3) {
      const variantCount = 1 + Math.floor(Math.random() * 3);
      for (let v = 0; v < variantCount; v++) {
        const variantPrice = Number(p.price) + Math.floor(Math.random() * 50000);
        await prisma.productVariant.create({
          data: {
            name: `Phiên bản ${v + 1}`,
            sku: `SKU-${p.slug.toUpperCase()}-V${v + 1}`,
            price: variantPrice,
            stock: Math.floor(Math.random() * 50),
            attributes: { edition: `Phiên bản ${v + 1}`, type: v === 0 ? "Bìa mềm" : "Bìa cứng" },
            productId: product.id,
          },
        });
      }
    }

    // Connect random tags
    const randomTags = tags.sort(() => 0.5 - Math.random()).slice(0, 2 + Math.floor(Math.random() * 3));
    for (const tag of randomTags) {
      await prisma.product.update({
        where: { id: product.id },
        data: { tags: { connect: { id: tag.id } } },
      });
    }
  }

  // ─── COUPONS ───
  console.log("Creating coupons...");

  const coupons = [
    { code: "WELCOME10", discountType: DiscountType.PERCENTAGE, discountValue: 10, minOrderValue: 100000, maxDiscount: 50000, usageLimit: 100, description: "Giảm 10% cho đơn hàng đầu tiên" },
    { code: "SUMMER20", discountType: DiscountType.PERCENTAGE, discountValue: 20, minOrderValue: 200000, maxDiscount: 100000, usageLimit: 200, description: "Giảm 20% mừng hè" },
    { code: "FREESHIP", discountType: DiscountType.FIXED, discountValue: 30000, minOrderValue: 150000, maxDiscount: 30000, usageLimit: 500, description: "Miễn phí vận chuyển" },
    { code: "BOOK50K", discountType: DiscountType.FIXED, discountValue: 50000, minOrderValue: 300000, maxDiscount: 50000, usageLimit: 150, description: "Giảm 50K cho đơn từ 300K" },
    { code: "VIP15", discountType: DiscountType.PERCENTAGE, discountValue: 15, minOrderValue: 500000, maxDiscount: 150000, usageLimit: 50, description: "Ưu đãi VIP giảm 15%" },
    { code: "NEWYEAR25", discountType: DiscountType.PERCENTAGE, discountValue: 25, minOrderValue: 400000, maxDiscount: 200000, usageLimit: 100, description: "Giảm 25% mừng năm mới" },
    { code: "STUDENT10", discountType: DiscountType.PERCENTAGE, discountValue: 10, minOrderValue: 50000, maxDiscount: 30000, usageLimit: 300, description: "Giảm 10% cho học sinh sinh viên" },
    { code: "BIGSALE30", discountType: DiscountType.PERCENTAGE, discountValue: 30, minOrderValue: 600000, maxDiscount: 300000, usageLimit: 50, description: "Siêu sale giảm 30%" },
    { code: "SHIP20K", discountType: DiscountType.FIXED, discountValue: 20000, minOrderValue: 100000, maxDiscount: 20000, usageLimit: 400, description: "Giảm 20K phí ship" },
    { code: "MEGA50", discountType: DiscountType.FIXED, discountValue: 100000, minOrderValue: 1000000, maxDiscount: 100000, usageLimit: 30, description: "Giảm 100K cho đơn hàng lớn" },
  ];

  const createdCoupons = [];
  for (const c of coupons) {
    const coupon = await prisma.coupon.create({
      data: {
        ...c,
        startDate: new Date("2024-01-01"),
        endDate: new Date("2025-12-31"),
        isActive: true,
        usedCount: Math.floor(Math.random() * (c.usageLimit || 50)),
      },
    });
    createdCoupons.push(coupon);
  }

  // ─── ADDRESSES ───
  console.log("Creating addresses...");

  for (const customer of customerUsers) {
    await prisma.address.create({
      data: {
        userId: customer.id,
        name: customer.name,
        phone: customer.phone || "0910000000",
        province: "TP. Hồ Chí Minh",
        district: ["Quận 1", "Quận 3", "Quận 7", "Bình Thạnh", "Phú Nhuận"][Math.floor(Math.random() * 5)],
        ward: ["Phường 1", "Phường 2", "Phường 3", "Phường 5", "Phường 10"][Math.floor(Math.random() * 5)],
        street: `${Math.floor(Math.random() * 300) + 1} ${["Nguyễn Huệ", "Lê Lợi", "Hai Bà Trưng", "Điện Biên Phủ", "Võ Văn Tần"][Math.floor(Math.random() * 5)]}`,
        isDefault: true,
        label: ["Nhà riêng", "Công ty", "Nhà ba mẹ"][Math.floor(Math.random() * 3)],
      },
    });
  }

  // ─── ORDERS ───
  console.log("Creating orders...");

  const orderStatuses = [OrderStatus.PENDING, OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.SHIPPING, OrderStatus.DELIVERED, OrderStatus.COMPLETED, OrderStatus.CANCELLED];
  const paymentMethods = [PaymentMethod.COD, PaymentMethod.VNPAY, PaymentMethod.BANK_TRANSFER];

  for (let i = 0; i < 500; i++) {
    const customer = customerUsers[Math.floor(Math.random() * customerUsers.length)];
    const status = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];
    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];

    const orderProducts = products.sort(() => 0.5 - Math.random()).slice(0, 1 + Math.floor(Math.random() * 4));
    let subtotal = 0;
    const orderItems = [];

    for (const product of orderProducts) {
      const quantity = 1 + Math.floor(Math.random() * 3);
      const price = Number(product.price);
      const total = price * quantity;
      subtotal += total;
      orderItems.push({ product, quantity, price, total });
    }

    const shippingFee = subtotal > 300000 ? 0 : 30000;
    const discount = Math.random() > 0.7 ? Math.floor(Math.random() * 50000) : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + shippingFee - discount + tax;

    const orderNumber = `ORD-${new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().slice(0, 10).replace(/-/g, "")}-${String(i + 1).padStart(4, "0")}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: customer.id,
        status,
        paymentMethod,
        paymentStatus: status === OrderStatus.CANCELLED ? PaymentStatus.FAILED : status === OrderStatus.COMPLETED ? PaymentStatus.PAID : PaymentStatus.PENDING,
        subtotal,
        shippingFee,
        discount,
        tax,
        total,
        shippingAddress: {
          name: customer.name,
          phone: customer.phone || "0910000000",
          province: "TP. Hồ Chí Minh",
          district: "Quận 1",
          ward: "Phường Bến Nghé",
          street: "123 Lê Lợi",
        },
        notes: Math.random() > 0.8 ? "Giao hàng giờ hành chính" : null,
        trackingNumber: status === OrderStatus.SHIPPING || status === OrderStatus.DELIVERED || status === OrderStatus.COMPLETED ? `TRK${Math.random().toString(36).substring(2, 10).toUpperCase()}` : null,
        shippingProvider: status === OrderStatus.SHIPPING || status === OrderStatus.DELIVERED || status === OrderStatus.COMPLETED ? ["GHTK", "Viettel Post", "J&T Express", "Ninja Van"][Math.floor(Math.random() * 4)] : null,
        deliveredAt: status === OrderStatus.DELIVERED || status === OrderStatus.COMPLETED ? new Date() : null,
        cancelledAt: status === OrderStatus.CANCELLED ? new Date() : null,
        cancelReason: status === OrderStatus.CANCELLED ? "Khách hàng không có nhu cầu" : null,
        couponId: Math.random() > 0.8 ? createdCoupons[Math.floor(Math.random() * createdCoupons.length)].id : null,
        createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      },
    });

    for (const item of orderItems) {
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: item.product.id,
          productName: item.product.name,
          price: item.price,
          quantity: item.quantity,
          total: item.total,
        },
      });
    }
  }

  // ─── REVIEWS ───
  console.log("Creating reviews...");

  const reviewTitles = [
    "Rất hay!", "Tuyệt vời", "Đáng đọc", "Sách hay nên mua",
    "Nội dung sâu sắc", "Giao hàng nhanh", "Đóng gói cẩn thận",
    "Sách đẹp", "Rất hài lòng", "Sẽ mua thêm",
  ];

  const reviewComments = [
    "Sách rất hay, nội dung sâu sắc và ý nghĩa. Mình đọc một mạch hết cuốn sách.",
    "Giao hàng nhanh, đóng gói cẩn thận. Sách in đẹp, chữ rõ ràng.",
    "Nội dung rất bổ ích, phù hợp với nhiều lứa tuổi. Rất đáng để đọc.",
    "Mình rất thích cuốn sách này. Tác giả viết rất cuốn hút.",
    "Sách hay, nhưng bìa hơi bị trầy xước một chút. Nội dung thì tuyệt vời.",
    "Đọc xong thấy thay đổi nhiều suy nghĩ. Cảm ơn tác giả và nhà xuất bản.",
    "Mua tặng bạn, bạn rất thích. Sách đẹp, nội dung hay.",
    "Lần đầu mua ở shop, rất ưng ý. Sẽ quay lại ủng hộ.",
  ];

  for (let i = 0; i < 1000; i++) {
    const customer = customerUsers[Math.floor(Math.random() * customerUsers.length)];
    const product = products[Math.floor(Math.random() * products.length)];
    const rating = 3 + Math.floor(Math.random() * 3); // 3-5

    try {
      await prisma.review.create({
        data: {
          userId: customer.id,
          productId: product.id,
          rating,
          title: reviewTitles[Math.floor(Math.random() * reviewTitles.length)],
          comment: reviewComments[Math.floor(Math.random() * reviewComments.length)],
          images: Math.random() > 0.8 ? [`https://picsum.photos/seed/review-${i}/400/400`] : [],
          isApproved: Math.random() > 0.2,
          createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        },
      });
    } catch {
      // Skip duplicate reviews
    }
  }

  // ─── BANNERS ───
  console.log("Creating banners...");

  const bannerData = [
    { title: "Siêu Sale Mùa Hè", subtitle: "Giảm đến 50% tất cả sách văn học", image: "https://picsum.photos/seed/banner1/1200/400", link: "/products?category=van-hoc", position: "home", sortOrder: 0 },
    { title: "Sách Mới Mỗi Ngày", subtitle: "Khám phá hàng ngàn đầu sách mới", image: "https://picsum.photos/seed/banner2/1200/400", link: "/products?sort=newest", position: "home", sortOrder: 1 },
    { title: "Miễn Phí Vận Chuyển", subtitle: "Cho đơn hàng từ 300.000đ", image: "https://picsum.photos/seed/banner3/1200/400", link: "/products", position: "home", sortOrder: 2 },
    { title: "Sách Kinh Tế Hay Nhất", subtitle: "Tuyển chọn sách kinh doanh bán chạy", image: "https://picsum.photos/seed/banner4/1200/400", link: "/categories/kinh-te-kinh-doanh", position: "sidebar", sortOrder: 0 },
    { title: "Tặng Bookmark Xinh", subtitle: "Cho mọi đơn hàng trong tháng", image: "https://picsum.photos/seed/banner5/1200/400", link: "/products", position: "popup", sortOrder: 0 },
  ];

  for (const b of bannerData) {
    await prisma.banner.create({
      data: {
        ...b,
        isActive: true,
        startDate: new Date("2024-01-01"),
        endDate: new Date("2025-12-31"),
      },
    });
  }

  // ─── BLOG POSTS ───
  console.log("Creating blog posts...");

  const blogPosts = [
    { title: "Top 10 Cuốn Sách Nên Đọc Trong Đời", slug: "top-10-cuon-sach-nen-doc-trong-doi", excerpt: "Danh sách những cuốn sách kinh điển mà mỗi người nên đọc ít nhất một lần trong đời.", content: "Nội dung bài viết về top 10 cuốn sách nên đọc..." },
    { title: "Cách Đọc Sách Hiệu Quả", slug: "cach-doc-sach-hieu-qua", excerpt: "Phương pháp đọc sách giúp bạn ghi nhớ và áp dụng kiến thức tốt hơn.", content: "Nội dung bài viết về cách đọc sách hiệu quả..." },
    { title: "Review Sách: Nhà Giả Kim", slug: "review-sach-nha-gia-kim", excerpt: "Cảm nhận chi tiết về cuốn sách Nhà Giả Kim của Paulo Coelho.", content: "Nội dung bài viết review sách Nhà Giả Kim..." },
    { title: "Sách Hay Cho Dân Công Nghệ", slug: "sach-hay-cho-dan-cong-nghe", excerpt: "Những cuốn sách không thể bỏ qua cho lập trình viên và dân IT.", content: "Nội dung bài viết về sách cho dân công nghệ..." },
    { title: "Xu Hướng Đọc Sách 2024", slug: "xu-huong-doc-sach-2024", excerpt: "Những xu hướng đọc sách mới nhất trong năm 2024.", content: "Nội dung bài viết về xu hướng đọc sách..." },
    { title: "Lợi Ích Của Việc Đọc Sách Mỗi Ngày", slug: "loi-ich-cua-viec-doc-sach-moi-ngay", excerpt: "10 lợi ích tuyệt vời của thói quen đọc sách hàng ngày.", content: "Nội dung bài viết về lợi ích đọc sách..." },
    { title: "Sách Kinh Doanh Cho Người Mới Bắt Đầu", slug: "sach-kinh-doanh-cho-nguoi-moi-bat-dau", excerpt: "Những cuốn sách kinh doanh dễ hiểu cho người mới khởi nghiệp.", content: "Nội dung bài viết về sách kinh doanh..." },
    { title: "Góc Nhìn: Văn Học Việt Nam Đương Đại", slug: "goc-nhin-van-hoc-viet-nam-duong-dai", excerpt: "Cái nhìn tổng quan về văn học Việt Nam đương đại.", content: "Nội dung bài viết về văn học Việt Nam..." },
    { title: "Cách Chọn Sách Phù Hợp Với Bản Thân", slug: "cach-chon-sach-phu-hop-voi-ban-than", excerpt: "Bí quyết chọn sách phù hợp với sở thích và nhu cầu của bạn.", content: "Nội dung bài viết về cách chọn sách..." },
    { title: "Sách Thiếu Nhi Hay Nhất Mọi Thời Đại", slug: "sach-thieu-nhi-hay-nhat-moi-thoi-dai", excerpt: "Tuyển tập những cuốn sách thiếu nhi kinh điển được yêu thích nhất.", content: "Nội dung bài viết về sách thiếu nhi..." },
  ];

  for (const post of blogPosts) {
    await prisma.blogPost.create({
      data: {
        ...post,
        coverImage: `https://picsum.photos/seed/${post.slug}/800/400`,
        authorId: admin1.id,
        isPublished: true,
        publishedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        seoTitle: post.title,
        seoDescription: post.excerpt,
      },
    });
  }

  // ─── SITE SETTINGS ───
  console.log("Creating site settings...");

  const settings = [
    { key: "site_name", value: "BookVerse" },
    { key: "site_description", value: "Nền tảng thương mại điện tử sách Việt Nam với trải nghiệm đọc thử AI-powered" },
    { key: "site_address", value: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh" },
    { key: "site_hotline", value: "1900 1234" },
    { key: "site_email", value: "contact@bookverse.vn" },
    { key: "site_facebook", value: "https://facebook.com/bookverse" },
    { key: "site_instagram", value: "https://instagram.com/bookverse" },
    { key: "site_youtube", value: "https://youtube.com/@bookverse" },
    { key: "site_tiktok", value: "https://tiktok.com/@bookverse" },
    { key: "shipping_free_threshold", value: "300000" },
    { key: "shipping_default_fee", value: "30000" },
    { key: "tax_rate", value: "5" },
    { key: "currency", value: "VND" },
    { key: "timezone", value: "Asia/Ho_Chi_Minh" },
  ];

  for (const setting of settings) {
    await prisma.siteSetting.create({ data: setting });
  }

  // ─── PAGES ───
  console.log("Creating static pages...");

  await prisma.page.create({
    data: {
      title: "Giới thiệu",
      slug: "about",
      content: "<h1>Giới thiệu về BookVerse</h1><p>BookVerse là nền tảng thương mại điện tử sách hàng đầu Việt Nam...</p>",
    },
  });

  await prisma.page.create({
    data: {
      title: "Liên hệ",
      slug: "contact",
      content: "<h1>Liên hệ với chúng tôi</h1><p>Địa chỉ: 123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</p>",
    },
  });

  await prisma.page.create({
    data: {
      title: "Điều khoản sử dụng",
      slug: "terms",
      content: "<h1>Điều khoản sử dụng</h1><p>Khi sử dụng dịch vụ của BookVerse, bạn đồng ý với các điều khoản sau...</p>",
    },
  });

  await prisma.page.create({
    data: {
      title: "Chính sách bảo mật",
      slug: "privacy",
      content: "<h1>Chính sách bảo mật</h1><p>BookVerse cam kết bảo vệ thông tin cá nhân của khách hàng...</p>",
    },
  });

  await prisma.page.create({
    data: {
      title: "Chính sách vận chuyển",
      slug: "shipping-policy",
      content: "<h1>Chính sách vận chuyển</h1><p>BookVerse giao hàng toàn quốc với mức phí ưu đãi...</p>",
    },
  });

  await prisma.page.create({
    data: {
      title: "Câu hỏi thường gặp",
      slug: "faq",
      content: "<h1>Câu hỏi thường gặp</h1><h2>Làm sao để đặt hàng?</h2><p>Bạn có thể đặt hàng trực tiếp trên website...</p>",
    },
  });

  // ─── AUDIT LOGS ───
  console.log("Creating audit logs...");

  const auditActions = ["CREATE", "UPDATE", "DELETE", "LOGIN", "LOGOUT"];
  const auditEntities = ["Product", "Order", "User", "Category", "Coupon", "Banner"];

  for (let i = 0; i < 200; i++) {
    const adminUser = [superAdmin, admin1, admin2][Math.floor(Math.random() * 3)];
    await prisma.auditLog.create({
      data: {
        userId: adminUser.id,
        action: auditActions[Math.floor(Math.random() * auditActions.length)],
        entity: auditEntities[Math.floor(Math.random() * auditEntities.length)],
        entityId: `entity-${i}`,
        details: { message: `Action performed at ${new Date().toISOString()}` },
        ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`,
        createdAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      },
    });
  }

  console.log("✅ Seeding completed!");
  console.log(`   Users: ${3 + 10 + 50} (3 admins, 10 staff, 50 customers)`);
  console.log(`   Categories: ${allCategories.length}`);
  console.log(`   Products: ${products.length}`);
  console.log(`   Coupons: ${createdCoupons.length}`);
  console.log(`   Orders: 500`);
  console.log(`   Reviews: 1000`);
  console.log(`   Banners: 5`);
  console.log(`   Blog Posts: 10`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });