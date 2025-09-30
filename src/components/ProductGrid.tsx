import { motion } from 'motion/react';
import { ProductCard } from './ProductCard';
import { Filter, Grid, List } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const mockProducts = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    price: 150000,
    originalPrice: 200000,
    image: "https://images.unsplash.com/photo-1640302104416-063dd2dbf1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zdGVyYSUyMHBsYW50JTIwcG90fGVufDF8fHx8MTc1ODc0NTM3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    category: "Tanaman Hias",
    difficulty: "Mudah" as const,
    isNew: true,
    isFavorite: true,
  },
  {
    id: 2,
    name: "Koleksi Succulent Mini",
    price: 75000,
    image: "https://images.unsplash.com/photo-1679273572860-a3803b0ba066?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWNjdWxlbnQlMjBwbGFudHMlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc1ODgzOTQzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    category: "Succulent",
    difficulty: "Mudah" as const,
    isNew: false,
    isFavorite: false,
  },
  {
    id: 3,
    name: "Fiddle Leaf Fig",
    price: 300000,
    image: "https://images.unsplash.com/photo-1673297353152-3db41196e243?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWRkbGUlMjBsZWFmJTIwZmlnJTIwcGxhbnR8ZW58MXx8fHwxNzU4ODQzMjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    category: "Tanaman Besar",
    difficulty: "Sedang" as const,
    isNew: false,
    isFavorite: true,
  },
  {
    id: 4,
    name: "Snake Plant (Sansevieria)",
    price: 120000,
    originalPrice: 150000,
    image: "https://images.unsplash.com/photo-1668426231244-1827c29ef8e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmFrZSUyMHBsYW50JTIwcG90dGVkfGVufDF8fHx8MTc1ODc4NzYwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    category: "Tanaman Udara",
    difficulty: "Mudah" as const,
    isNew: true,
    isFavorite: false,
  },
  {
    id: 5,
    name: "Peace Lily",
    price: 180000,
    image: "https://images.unsplash.com/photo-1715756673597-0eae7ec97fbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZSUyMGxpbHklMjB3aGl0ZSUyMGZsb3dlcnxlbnwxfHx8fDE3NTg4NDMyNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.5,
    category: "Tanaman Berbunga",
    difficulty: "Sedang" as const,
    isNew: false,
    isFavorite: true,
  },
  {
    id: 6,
    name: "Rubber Plant",
    price: 250000,
    image: "https://images.unsplash.com/photo-1591656884447-8562e2373a66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydWJiZXIlMjBwbGFudCUyMGluZG9vcnxlbnwxfHx8fDE3NTg3ODc2MDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    category: "Tanaman Hias",
    difficulty: "Sedang" as const,
    isNew: false,
    isFavorite: false,
  },
];

const categories = ["Semua", "Tanaman Hias", "Succulent", "Tanaman Besar", "Tanaman Udara", "Tanaman Berbunga"];

export function ProductGrid() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-green-600">
            Koleksi Tanaman Terbaik
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Temukan tanaman impian Anda dari koleksi kami yang carefully curated.
            Setiap tanaman dipilih dengan kualitas terbaik untuk mempercantik ruang Anda.
          </p>
        </motion.div>

        {/* Filter and view controls */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8"
        >
          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <motion.div
                key={category}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge
                  variant={index === 0 ? "default" : "secondary"}
                  className={`cursor-pointer transition-colors ${
                    index === 0 
                      ? "bg-green-600 hover:bg-green-700" 
                      : "hover:bg-green-100"
                  }`}
                >
                  {category}
                </Badge>
              </motion.div>
            ))}
          </div>

          {/* View controls */}
          <div className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="ghost" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="ghost" size="icon">
                <Grid className="h-4 w-4" />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="ghost" size="icon">
                <List className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Products grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {mockProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </motion.div>

        {/* Load more button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-12"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 border-green-200 hover:bg-green-50"
            >
              Muat Lebih Banyak Tanaman
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}