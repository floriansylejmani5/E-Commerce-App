import { useState } from 'react'
import { 
  Users, 
  Award, 
  Target, 
  Heart, 
  Shield, 
  Truck, 
  Headphones, 
  Star,
  CheckCircle,
  Globe,
  Clock,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'

const About = () => {
  const [activeTab, setActiveTab] = useState('mission')

  const stats = [
    { icon: Users, label: 'Happy Customers', value: '10,000+' },
    { icon: Award, label: 'Products Sold', value: '50,000+' },
    { icon: Globe, label: 'Countries Served', value: '25+' },
    { icon: Star, label: 'Average Rating', value: '4.8/5' }
  ]

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'We put our customers at the heart of everything we do, ensuring their satisfaction is our top priority.'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Every product goes through rigorous quality checks to ensure you receive only the best.'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'We understand the importance of timely delivery and work hard to get your orders to you quickly.'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our dedicated support team is always here to help you with any questions or concerns.'
    }
  ]

  const team = [
    {
      name: 'Florian Sylejmani',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
      bio: 'Computer Science graduate with a passion for creating innovative e-commerce solutions.'
    },
    {
      name: 'Sarah Johnson',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300',
      bio: 'Experienced in supply chain management and customer service excellence.'
    },
    {
      name: 'Mike Chen',
      role: 'Lead Developer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
      bio: 'Full-stack developer specializing in modern web technologies and user experience.'
    },
    {
      name: 'Emily Davis',
      role: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
      bio: 'Digital marketing expert focused on building brand awareness and customer engagement.'
    }
  ]

  const tabs = [
    { id: 'mission', label: 'Our Mission' },
    { id: 'story', label: 'Our Story' },
    { id: 'team', label: 'Our Team' },
    { id: 'values', label: 'Our Values' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Florian's Store
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Your trusted partner in online shopping, delivering quality products 
              and exceptional service since 2024.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabbed Content */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 mx-2 mb-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl mx-auto">
            {activeTab === 'mission' && (
              <div className="text-center">
                <Target className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  To revolutionize online shopping by providing a seamless, secure, 
                  and enjoyable experience for customers worldwide. We strive to offer 
                  the highest quality products at competitive prices while maintaining 
                  exceptional customer service standards.
                </p>
                <div className="grid md:grid-cols-2 gap-8 text-left">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      What We Do
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Curate high-quality products from trusted suppliers</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Provide fast and reliable shipping worldwide</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Offer 24/7 customer support and assistance</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Ensure secure and easy payment processing</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      Our Goals
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Expand to serve customers in 50+ countries</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Maintain 99% customer satisfaction rate</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Reduce carbon footprint through sustainable practices</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span>Innovate with cutting-edge technology</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'story' && (
              <div className="text-center">
                <Heart className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <div className="prose prose-lg max-w-none text-gray-600">
                  <p className="mb-6">
                    Florian's Store was born from a simple idea: to make online shopping 
                    more accessible, reliable, and enjoyable for everyone. Founded in 2024 
                    by Florian Sylejmani, a Computer Science graduate from UBT University, 
                    our journey began with a vision to bridge the gap between quality products 
                    and exceptional customer service.
                  </p>
                  <p className="mb-6">
                    What started as a small project to showcase modern web development skills 
                    quickly evolved into a full-fledged e-commerce platform. We recognized 
                    the need for a shopping experience that prioritizes user satisfaction, 
                    product quality, and seamless transactions.
                  </p>
                  <p className="mb-6">
                    Today, we're proud to serve thousands of customers worldwide, offering 
                    everything from cutting-edge electronics to everyday essentials. Our 
                    commitment to innovation, quality, and customer satisfaction continues 
                    to drive us forward as we expand our product range and improve our services.
                  </p>
                  <p>
                    Every day, we work tirelessly to ensure that your shopping experience 
                    with us is nothing short of exceptional. Thank you for being part of 
                    our story and for trusting us with your online shopping needs.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                  Meet Our Team
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {team.map((member, index) => (
                    <div key={index} className="text-center">
                      <div className="relative mb-4">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-32 h-32 rounded-full mx-auto object-cover"
                        />
                        <div className="absolute inset-0 rounded-full bg-blue-600 bg-opacity-20"></div>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {member.name}
                      </h3>
                      <p className="text-blue-600 font-medium mb-3">
                        {member.role}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {member.bio}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'values' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                  Our Core Values
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {values.map((value, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-6">
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <value.icon className="w-6 h-6 text-blue-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h3 className="text-xl font-semibold text-gray-900 mb-3">
                            {value.title}
                          </h3>
                          <p className="text-gray-600">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of satisfied customers and discover amazing products today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Products
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
