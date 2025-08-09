import RootLayout from '../[locale]/layout';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <RootLayout>{children}</RootLayout>;
};

export default Layout;
