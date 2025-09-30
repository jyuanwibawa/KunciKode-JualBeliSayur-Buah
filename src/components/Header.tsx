import { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, ShoppingCart, Search, Menu, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { AuthDialog } from './AuthDialog';

export function Header() {
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const openLoginDialog = () => {
    setAuthMode('login');
    setIsAuthDialogOpen(true);
  };

  const openRegisterDialog = () => {
    setAuthMode('register');
    setIsAuthDialogOpen(true);
  };
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Leaf className="h-8 w-8 text-green-600" />
            </motion.div>
            <span className="text-xl">PlantShop</span>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="hidden md:flex flex-1 max-w-md mx-8"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Cari tanaman impian Anda..."
                className="pl-10 pr-4"
              />
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="hidden md:flex items-center space-x-6"
          >
            <motion.a
              whileHover={{ y: -2 }}
              href="#"
              className="text-sm hover:text-green-600 transition-colors"
            >
              Beranda
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href="#"
              className="text-sm hover:text-green-600 transition-colors"
            >
              Tanaman
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href="#"
              className="text-sm hover:text-green-600 transition-colors"
            >
              Perawatan
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href="#"
              className="text-sm hover:text-green-600 transition-colors"
            >
              Kontak
            </motion.a>
          </motion.nav>

          {/* Auth, Cart & Mobile Menu */}
          <div className="flex items-center space-x-2">
            {/* Login Button */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:block"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={openLoginDialog}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
              >
                <User className="h-4 w-4 mr-2" />
                Masuk
              </Button>
            </motion.div>

            {/* Register Button */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:block"
            >
              <Button
                size="sm"
                onClick={openRegisterDialog}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Daftar
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                >
                  3
                </motion.span>
              </Button>
            </motion.div>
            
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Auth Dialog */}
      <AuthDialog
        isOpen={isAuthDialogOpen}
        onClose={() => setIsAuthDialogOpen(false)}
        initialMode={authMode}
      />
    </motion.header>
  );
}