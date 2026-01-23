function Footer() {
  return (
    <footer className="bg-green-900 text-green-100">
      <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm">
        © {new Date().getFullYear()} Botanical Garden Plant Information System
      </div>
    </footer>
  );
}

export default Footer