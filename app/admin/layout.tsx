import SideBar from "../components/adminComponents/SideBar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (<>
  <div className="flex">
    <SideBar/>

  </div>
  
  </>);
}
