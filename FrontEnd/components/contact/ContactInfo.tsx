"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-100"
    >
      <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
        Contact Information
      </h3>

      <div className="space-y-6">

        {/* Address */}
        <div className="flex items-start">
          <div className="bg-primary/10 p-3 rounded-full mr-4">
            <MapPin className="h-6 w-6 text-primary" />
          </div>

          <div>
            <h4 className="font-semibold text-lg">Our Location</h4>

            <p className="text-gray-600 mt-1">
              V.P.O. Bari <br />
              Teh. Jaswan <br />
              Distt. Kangra (H.P.) <br />
              176502
            </p>

            <Button variant="link" className="p-0 h-auto mt-1 text-primary" asChild>
              <a
                href="https://maps.google.com/?q=Bari+Jaswan+Kangra+Himachal+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                View on map <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </Button>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start">
          <div className="bg-primary/10 p-3 rounded-full mr-4">
            <Phone className="h-6 w-6 text-primary" />
          </div>

          <div>
            <h4 className="font-semibold text-lg">Phone Number</h4>

            <p className="text-gray-600 mt-1">Main: +91 8580799578</p>
            <p className="text-gray-600">Support: +91 8580799578</p>

            <Button variant="link" className="p-0 h-auto mt-1 text-primary" asChild>
              <a href="tel:+918580799578">
                Call us now
              </a>
            </Button>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start">
          <div className="bg-primary/10 p-3 rounded-full mr-4">
            <Mail className="h-6 w-6 text-primary" />
          </div>

          <div>
            <h4 className="font-semibold text-lg">Email Address</h4>

            <p className="text-gray-600 mt-1">
              dhimananshul824@gmail.com
            </p>

            <p className="text-gray-600">
              dhimananshul824@gmail.com
            </p>

            <Button variant="link" className="p-0 h-auto mt-1 text-primary" asChild>
              <a href="mailto:dhimananshul824@gmail.com">
                Email us
              </a>
            </Button>
          </div>
        </div>

        {/* Business Hours */}
        <div className="flex items-start">
          <div className="bg-primary/10 p-3 rounded-full mr-4">
            <Clock className="h-6 w-6 text-primary" />
          </div>

          <div>
            <h4 className="font-semibold text-lg">Business Hours</h4>

            <p className="text-gray-600 mt-1">Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p className="text-gray-600">Saturday: 10:00 AM - 4:00 PM</p>
            <p className="text-gray-600">Sunday: Also Open</p>
          </div>
        </div>

      </div>

      {/* Social Links */}
      <div className="mt-8">
        <div className="bg-gray-100 rounded-lg p-4">

          <h4 className="font-semibold mb-2">
            Connect With Us
          </h4>

          <div className="flex space-x-4">

            {/* Instagram */}
            <a
              href="https://instagram.com/anshul_.dhiman_"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary/10 hover:bg-primary/20 transition-colors p-2 rounded-full"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/instagram.svg"
                alt="Instagram"
                className="h-5 w-5"
              />
            </a>

            {/* Email */}
            <a
              href="mailto:dhimananshul824@gmail.com"
              className="bg-primary/10 hover:bg-primary/20 transition-colors p-2 rounded-full"
            >
              <Mail className="h-5 w-5 text-primary" />
            </a>

            {/* Facebook */}
            <a
              href="#"
              className="bg-primary/10 hover:bg-primary/20 transition-colors p-2 rounded-full"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/facebook.svg"
                alt="Facebook"
                className="h-5 w-5"
              />
            </a>

          </div>
        </div>
      </div>

    </motion.div>
  )
}