// File: src/pages/Index.tsx

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Download, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Your HomePage content here */}
      <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Dhanasekar Venkatesan</h1>
          <p>DevOps Engineer | AWS & Azure Certified</p>
          {/* Rest of your homepage content */}
        </div>
      </section>
    </div>
  );
};

export default Index;
