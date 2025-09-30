import { motion } from 'motion/react';
import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Footer() {
  return (
    <footer className="bg-green-50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
              >
                <Leaf className="h-8 w-8 text-green-600" />
              </motion.div>
              <span className="text-xl">PlantShop</span>
            </div>
            <p className="text-muted-foreground">
              Menyediakan tanaman berkualitas tinggi untuk mempercantik rumah Anda. 
              Kami berkomitmen memberikan yang terbaik untuk setiap pelanggan.
            </p>
            <div className="flex space-x-3">
              {[Facebook, Instagram, Twitter].map((Icon, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button variant="ghost" size="icon" className="text-green-600 hover:bg-green-100">
                    <Icon className="h-5 w-5" />
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-lg">Tautan Cepat</h3>
            <ul className="space-y-2">
              {[
                "Tentang Kami",
                "Katalog Tanaman",
                "Panduan Perawatan",
                "Tips & Trik",
                "Kontak",
              ].map((link, index) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-green-600 transition-colors"
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-lg">Kontak Kami</h3>
            <div className="space-y-3">
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center space-x-3 text-muted-foreground"
              >
                <Phone className="h-4 w-4 text-green-600" />
                <span>+62 812-3456-7890</span>
              </motion.div>
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center space-x-3 text-muted-foreground"
              >
                <Mail className="h-4 w-4 text-green-600" />
                <span>info@plantshop.com</span>
              </motion.div>
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-start space-x-3 text-muted-foreground"
              >
                <MapPin className="h-4 w-4 text-green-600 mt-0.5" />
                <span>
                  Jl. Tanaman Indah No. 123<br />
                  Jakarta Selatan, 12345
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-lg">Newsletter</h3>
            <p className="text-muted-foreground">
              Dapatkan tips perawatan tanaman dan penawaran menarik langsung di email Anda.
            </p>
            <div className="space-y-2">
              <Input
                placeholder="Email Anda"
                className="bg-white"
              />
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Berlangganan
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <p className="text-muted-foreground text-sm">
            © 2025 PlantShop. Semua hak dilindungi.
          </p>
          <div className="flex space-x-6 text-sm">
            <motion.a
              whileHover={{ y: -1 }}
              href="#"
              className="text-muted-foreground hover:text-green-600 transition-colors"
            >
              Kebijakan Privasi
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              href="#"
              className="text-muted-foreground hover:text-green-600 transition-colors"
            >
              Syarat & Ketentuan
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              href="#"
              className="text-muted-foreground hover:text-green-600 transition-colors"
            >
              FAQ
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}