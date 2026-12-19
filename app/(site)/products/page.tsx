import ProductsView from '@/components/ProductsView';
import { meta } from '@/lib/seo';

export const metadata = meta('خرید پمپ شناور | انواع خانگی، کشاورزی، صنعتی و فاضلابی', 'خرید انواع پمپ شناور خانگی، کشاورزی، صنعتی و فاضلابی با گارانتی معتبر، مشاوره رایگان و ارسال به سراسر کشور.', '/products');
export default function Page() {
  return <ProductsView title="خرید پمپ شناور؛ انواع خانگی، کشاورزی، صنعتی و فاضلابی" intro="انواع پمپ شناور با گارانتی معتبر و مشاوره رایگان انتخاب. مدل مناسب خود را بر اساس دسته‌بندی پیدا کنید." crumb={[{ name: 'محصولات' }]} />;
}
