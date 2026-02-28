export function Footer() {
  return (
    <footer className="bg-green-900 text-white mt-16 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">About Us</h3>
            <p className="text-green-100">
              We curate the finest homemade paintings from talented artists around the world. Each piece is a unique expression of creativity and passion.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-green-100">
              <li>
                <a href="/shop" className="hover:text-green-300">
                  Shop
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-300">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-300">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <p className="text-green-100 mb-2">Email: hello@paintingshop.com</p>
            <p className="text-green-100 mb-2">Phone: +1 (555) 123-4567</p>
            <p className="text-green-100">Hours: Mon-Fri, 9AM-6PM</p>
          </div>
        </div>

        <div className="border-t border-green-700 pt-8 text-center text-green-100">
          <p>&copy; 2024 Homemade Painting Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
