import Image from "next/image";
import Header from "./components/Header";
import BlogCard from "./components/BlogCard";
import BlogList from "./components/BlogList";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className=" min-h-screen ">
     <Header/>
     <BlogList/>
     <Footer/>
    </div>
  );
}
