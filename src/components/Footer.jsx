import '@/components/Footer.css';

const Footer = () => {
  const testWorkflow = () => {
    console.log('hello world');
  };
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} NAVA. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
