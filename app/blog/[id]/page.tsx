import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import Image from "next/image"
import { Calendar, User, Clock, ArrowLeft } from "lucide-react"

const blogContent: Record<
  number,
  {
    title: string
    author: string
    date: string
    readTime: string
    category: string
    image: string
    content: string
    excerpt: string
  }
> = {
  1: {
    title: "Các xu hướng vải thời trang cho mùa hè 2024",
    author: "Nguyễn Minh Hương",
    date: "15 Tháng 6, 2024",
    readTime: "5 phút",
    category: "Xu hướng",
    image: "/summer-fabric-trends-2024.jpg",
    excerpt: "Khám phá những xu hướng vải tiên tiến nhất cho mùa hè năm nay, từ vải linen nhẹ đến cotton có họa tiết.",
    content: `
    <h2>Mở đầu</h2>
    <p>Mùa hè 2024 mang đến những xu hướng vải mới và thú vị. Chúng tôi sẽ khám phá những lựa chọn tốt nhất để giữ mát mẻ và phong cách.</p>
    
    <h2>1. Linen - Chất liệu quốc vương</h2>
    <p>Vải linen tiếp tục là lựa chọn hàng đầu cho mùa hè. Nó thoáng khí, nhẹ và có khả năng hấp thụ độ ẩm tuyệt vời. Năm nay, các màu bóng mát như xanh lam, xanh lục và trắng kem rất phổ biến.</p>
    
    <h2>2. Cotton có họa tiết</h2>
    <p>Cotton với các họa tiết hoa, bông, và các hình học đơn giản đang là xu hướng. Những mẫu nhỏ gọn và tinh tế mang lại sự tinh tế cho các bộ đồ mùa hè.</p>
    
    <h2>3. Vải Voile nhẹ nhàng</h2>
    <p>Voile là một loại vải cotton mỏng với tính thoáng khí cao. Nó hoàn hảo cho các chiếc váy dạo phố và áo sơ mi mùa hè.</p>
    
    <h2>Kết luận</h2>
    <p>Mùa hè 2024 là về sự thoải mái và kiểu dáng. Lựa chọn các loại vải nhẹ, thoáng khí và có màu sắc tươi sáng để tận hưởng mùa hè một cách tuyệt vời.</p>
    `,
  },
  2: {
    title: "Quy trình sản xuất vải bền vững",
    author: "Trần Thị Lan",
    date: "10 Tháng 6, 2024",
    readTime: "7 phút",
    category: "Bền vững",
    image: "/sustainable-textile-production.jpg",
    excerpt: "Chúng tôi giải thích cách sản xuất vải bền vững có thể giảm tác động tiêu cực đến môi trường.",
    content: `
    <h2>Giới thiệu</h2>
    <p>Sản xuất vải bền vững là một phần quan trọng của tương lai ngành dệt may. Hãy cùng khám phá những quy trình bền vững.</p>
    
    <h2>1. Sử dụng nguyên liệu thô tự nhiên</h2>
    <p>Sử dụng cotton hữu cơ, linen và các sợi tự nhiên khác giảm độc tính của các hóa chất nông nghiệp.</p>
    
    <h2>2. Nhuộm thân thiện với môi trường</h2>
    <p>Các quy trình nhuộm bền vững sử dụng ít nước và hóa chất hơn, giảm ô nhiễm đáng kể.</p>
    
    <h2>3. Tái chế và vòng lặp</h2>
    <p>Các sản phẩm dệt may có thể được tái chế thành sợi mới, giảm lãng phí.</p>
    
    <h2>Kết luận</h2>
    <p>Sản xuất vải bền vững không chỉ tốt cho môi trường mà còn tốt cho tương lai ngành công nghiệp.</p>
    `,
  },
  3: {
    title: "Hướng dẫn chăm sóc vải silk đúng cách",
    author: "Lê Văn Tuấn",
    date: "5 Tháng 6, 2024",
    readTime: "6 phút",
    category: "Hướng dẫn",
    image: "/silk-fabric-care-guide.jpg",
    excerpt: "Tìm hiểu cách giặt, nhuộm và bảo quản vải silk để kéo dài tuổi thọ của các sản phẩm yêu thích.",
    content: `
    <h2>Giới thiệu</h2>
    <p>Vải silk là một chất liệu cao cấp yêu cầu chăm sóc đặc biệt. Dưới đây là hướng dẫn chi tiết.</p>
    
    <h2>1. Giặt silk</h2>
    <p>Luôn giặt tay bằng nước lạnh và xà phòng nhẹ. Tránh máy giặt và tẩy sạch mạnh.</p>
    
    <h2>2. Sấy khô</h2>
    <p>Vắt nhẹ nhàng bằng khăn và treo khô trong bóng mát. Không bao giờ sử dụng máy sấy.</p>
    
    <h2>3. Ủi silk</h2>
    <p>Ủi ở nhiệt độ thấp khi vải còn hơi ẩm. Đặt một tấm vải lót để bảo vệ silk.</p>
    
    <h2>Kết luận</h2>
    <p>Với chăm sóc thích hợp, các sản phẩm silk của bạn sẽ kéo dài qua nhiều năm.</p>
    `,
  },
  4: {
    title: "Công nghệ in vải số tiên tiến nhất",
    author: "Phạm Minh Huy",
    date: "1 Tháng 6, 2024",
    readTime: "8 phút",
    category: "Công nghệ",
    image: "/digital-fabric-printing-technology.jpg",
    excerpt: "Tìm hiểu về công nghệ in vải số mới nhất cho phép tạo ra các thiết kế phức tạp và chi tiết.",
    content: `
    <h2>Giới thiệu</h2>
    <p>In vải số là một bước đột phá trong ngành dệt may, cho phép tạo ra các thiết kế phức tạp với tốc độ nhanh.</p>
    
    <h2>1. In phun thẳng lên vải</h2>
    <p>Công nghệ này cho phép in trực tiếp vào vải mà không cần màn lưới, tiết kiệm chi phí.</p>
    
    <h2>2. Độ chi tiết cao</h2>
    <p>In số cho phép tạo ra các thiết kế photoraph với độ chi tiết và độ chính xác cao.</p>
    
    <h2>3. Bền vững</h2>
    <p>Sử dụng ít mực và nước hơn so với các phương pháp truyền thống.</p>
    
    <h2>Kết luận</h2>
    <p>In vải số là tương lai của thiết kế vải, cho phép sáng tạo không giới hạn.</p>
    `,
  },
  5: {
    title: "Vải dệt thủ công - một nghệ thuật cổ xưa",
    author: "Nguyễn Thị Hà",
    date: "28 Tháng 5, 2024",
    readTime: "6 phút",
    category: "Truyền thống",
    image: "/handwoven-fabric-traditional.jpg",
    excerpt: "Khám phá vẻ đẹp và giá trị của các sản phẩm dệt thủ công truyền thống được sản xuất thủ công.",
    content: `
    <h2>Giới thiệu</h2>
    <p>Dệt thủ công là một nghệ thuật cổ xưa vẫn còn được thực hành bởi các nghệ nhân tài ba.</p>
    
    <h2>1. Kỹ năng và kinh nghiệm</h2>
    <p>Mỗi dệt thủ công đòi hỏi hàng năm đào tạo và hoàn thiện kỹ năng.</p>
    
    <h2>2. Chất lượng độc đáo</h2>
    <p>Mỗi sản phẩm dệt thủ công là độc nhất vô nhị, với các biến thể nhỏ tạo nên tính riêng.</p>
    
    <h2>3. Bền vững</h2>
    <p>Dệt thủ công sử dụng các quy trình thân thiện với môi trường và không có chất thải nhiều.</p>
    
    <h2>Kết luận</h2>
    <p>Dệt thủ công là một cách luyện tập bền vững và tạo ra các sản phẩm chất lượng cao.</p>
    `,
  },
  6: {
    title: "Xu hướng màu sắc vải năm 2024",
    author: "Trần Anh Minh",
    date: "20 Tháng 5, 2024",
    readTime: "5 phút",
    category: "Thiết kế",
    image: "/color-trends-fabric-design.jpg",
    excerpt: "Chuẩn mực xu hướng màu sắc cho năm 2024 từ các nhà thiết kế hàng đầu và lĩnh vực thời trang.",
    content: `
    <h2>Giới thiệu</h2>
    <p>Các xu hướng màu sắc thay đổi hàng năm, và 2024 mang đến một bảng màu tươi sáng và bình tĩnh.</p>
    
    <h2>1. Màu thiền tĩnh</h2>
    <p>Những màu trầm như bụi hoa, xám xanh lá được mong muốn cho sự bình yên.</p>
    
    <h2>2. Màu neon</h2>
    <p>Các màu neon và rực rỡ đối lập với các màu trầm, tạo nên sự cân bằng thú vị.</p>
    
    <h2>3. Độc lập và cá nhân</h2>
    <p>Các màu sắc riêng và bản sắc cá nhân được khuyến khích trong năm 2024.</p>
    
    <h2>Kết luận</h2>
    <p>Năm 2024 là về việc tìm các màu sắc phù hợp với cá nhân bạn và tạo ra phong cách riêng.</p>
    `,
  },
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const postId = Number.parseInt(params.id)
  const post = blogContent[postId]

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-primary">Bài viết không tìm thấy</h1>
          <Link href="/blog" className="text-accent mt-4 inline-flex items-center gap-2">
            <ArrowLeft size={16} />
            Quay lại blog
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-secondary/30 py-4 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Quay lại blog
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="mb-12">
            <span className="text-sm text-accent font-semibold uppercase">{post.category}</span>
            <h1 className="font-serif text-5xl font-bold text-primary mt-4 mb-6">{post.title}</h1>

            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex gap-2 items-center">
                <User size={16} />
                <span>{post.author}</span>
              </div>
              <div className="flex gap-2 items-center">
                <Calendar size={16} />
                <span>{post.date}</span>
              </div>
              <div className="flex gap-2 items-center">
                <Clock size={16} />
                <span>{post.readTime} đọc</span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative h-96 mb-12 rounded-lg overflow-hidden">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              width={800}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Excerpt */}
          <p className="text-xl text-muted-foreground leading-relaxed mb-8 pb-8 border-b border-border">
            {post.excerpt}
          </p>

          {/* Content */}
          <div className="prose prose-sm max-w-none text-foreground mb-12">
            <div
              dangerouslySetInnerHTML={{
                __html: post.content
                  .split("<h2>")
                  .map(
                    (section) =>
                      `<div class="mb-8">${section ? `<h2 class="font-serif text-2xl font-bold text-primary mt-8 mb-4">${section}` : ""}</div>`,
                  )
                  .join("")
                  .replace(/<p>/g, '<p class="text-muted-foreground leading-relaxed mb-4">')
                  .replace(/<h2/g, "<h2"),
              }}
            />
          </div>

          {/* Author Info */}
          <div className="bg-secondary/50 p-8 rounded-lg mt-16">
            <h3 className="font-semibold text-primary mb-2">Về tác giả</h3>
            <p className="text-muted-foreground">
              {post.author} là một chuyên gia trong lĩnh vực dệt may với hơn 10 năm kinh nghiệm. Ông/bà đam mê viết về
              xu hướng vải và các quy trình sản xuất bền vững.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}
